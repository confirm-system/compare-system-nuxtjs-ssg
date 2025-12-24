export default defineNuxtRouteMiddleware((to, from) => {
  const token = useCookie<string | null>('user_token', {
    default: () => null,
  });

  // クライアントサイドでlocalStorageからも取得
  let clientToken: string | null = null;
  if (process.client) {
    clientToken = localStorage.getItem('user_token');
  }

  const hasToken = !!token.value || !!clientToken;

  // ログイン/登録ページへのアクセス時、既にトークンがある場合はリダイレクト
  if ((to.path === '/login' || to.path === '/register') && hasToken) {
    return navigateTo('/profile');
  }

  // 保護されたページへのアクセス時、トークンがない場合はログインページにリダイレクト
  const publicPaths = ['/', '/login', '/register'];
  if (!publicPaths.includes(to.path) && !hasToken) {
    return navigateTo('/login');
  }
});
