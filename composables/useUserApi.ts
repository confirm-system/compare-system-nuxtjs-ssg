/**
 * 一般ユーザー向けAPIクライアント Composable
 */

export interface RegisterRequest {
  email: string;
  password: string;
  name: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  user: {
    id: number;
    email: string;
    name: string;
  };
}

export interface Profile {
  id: number;
  email: string;
  name: string;
  bio?: string;
  avatar?: string;
}

export interface UpdateProfileRequest {
  name?: string;
  bio?: string;
  avatar?: string;
}

export type ApiType = 'echo' | 'laravel';

class UserApiError extends Error {
  constructor(
    message: string,
    public statusCode?: number,
    public response?: unknown
  ) {
    super(message);
    this.name = 'UserApiError';
  }
}

export const useUserApi = () => {
  const config = useRuntimeConfig();
  const token = useCookie<string | null>('user_token', {
    default: () => null,
  });

  // localStorageからもトークンを取得（フォールバック）
  const getToken = (): string | null => {
    if (process.server) return null;
    return token.value || localStorage.getItem('user_token');
  };

  const getApiType = (): ApiType => {
    if (process.server) return 'echo';
    return (localStorage.getItem('user_api_type') as ApiType) || 'echo';
  };

  const setToken = (newToken: string, apiType: ApiType = 'echo'): void => {
    token.value = newToken;
    if (process.client) {
      localStorage.setItem('user_token', newToken);
      localStorage.setItem('user_api_type', apiType);
    }
  };

  const removeToken = (): void => {
    token.value = null;
    if (process.client) {
      localStorage.removeItem('user_token');
      localStorage.removeItem('user_api_type');
    }
  };

  const getApiUrl = (apiType: ApiType = 'echo') => {
    if (apiType === 'laravel') {
      return `${config.public.apiLaravelUrl}/users`;
    }
    return `${config.public.apiEchoUrl}/users`;
  };


  const fetchWithAuth = async <T>(
    url: string,
    options: any = {}
  ): Promise<T> => {
    const currentToken = getToken();
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    };

    if (currentToken) {
      headers['Authorization'] = `Bearer ${currentToken}`;
    }

    try {
      const response = await $fetch<T>(url, {
        ...options,
        headers,
      });
      return response;
    } catch (error: any) {
      if (error.status === 401) {
        removeToken();
        await navigateTo('/login');
      }
      throw new UserApiError(
        error.data?.message || error.message || 'エラーが発生しました',
        error.status
      );
    }
  };

  return {
    /**
     * ユーザー登録
     */
    register: async (data: RegisterRequest, apiType: ApiType = 'echo'): Promise<LoginResponse> => {
      const response = await fetchWithAuth<LoginResponse>(
        `${getApiUrl(apiType)}/register`,
        {
          method: 'POST',
          body: data,
        }
      );
      setToken(response.token, apiType);
      return response;
    },

    /**
     * ログイン
     */
    login: async (data: LoginRequest, apiType: ApiType = 'echo'): Promise<LoginResponse> => {
      const response = await fetchWithAuth<LoginResponse>(
        `${getApiUrl(apiType)}/login`,
        {
          method: 'POST',
          body: data,
        }
      );
      setToken(response.token, apiType);
      return response;
    },

    /**
     * ログアウト
     */
    logout: async (): Promise<void> => {
      const apiType = getApiType();
      try {
        await fetchWithAuth(`${getApiUrl(apiType)}/logout`, {
          method: 'POST',
        });
      } catch (error) {
        // エラーが発生してもトークンは削除する
        console.error('Logout error:', error);
      } finally {
        removeToken();
      }
    },

    /**
     * プロフィール取得
     */
    getProfile: async (): Promise<Profile> => {
      const apiType = getApiType();
      return fetchWithAuth<Profile>(`${getApiUrl(apiType)}/profile`, {
        method: 'GET',
      });
    },

    /**
     * プロフィール更新
     */
    updateProfile: async (data: UpdateProfileRequest): Promise<Profile> => {
      const apiType = getApiType();
      return fetchWithAuth<Profile>(`${getApiUrl(apiType)}/profile`, {
        method: 'PUT',
        body: data,
      });
    },

    /**
     * 現在のユーザー情報取得（プロフィールと同じ）
     */
    getCurrentUser: async (): Promise<Profile> => {
      const apiType = getApiType();
      return fetchWithAuth<Profile>(`${getApiUrl(apiType)}/profile`, {
        method: 'GET',
      });
    },

    /**
     * トークン取得
     */
    getToken,

    /**
     * トークン削除
     */
    removeToken,
  };
};
