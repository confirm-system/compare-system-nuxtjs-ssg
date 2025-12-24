<template>
  <div
    class="bg-gray-50 min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8"
  >
    <MoleculesCard class="max-w-md w-full space-y-8">
      <div>
        <h2 class="mt-6 text-center text-3xl font-extrabold text-gray-900">
          新規登録
        </h2>
      </div>
      <div class="mt-8 space-y-6">
        <AtomsAlert v-if="error" type="error">{{ error }}</AtomsAlert>

        <div class="space-y-4">
          <MoleculesFormField
            label="メールアドレス"
            type="email"
            autocomplete="email"
            required
            placeholder="メールアドレス"
            v-model="email"
            :error="fieldErrors.email"
          />
          <MoleculesFormField
            label="パスワード"
            type="password"
            autocomplete="new-password"
            required
            placeholder="パスワード"
            v-model="password"
            :error="fieldErrors.password"
          />
          <MoleculesFormField
            label="お名前"
            type="text"
            autocomplete="name"
            required
            :maxlength="255"
            placeholder="お名前"
            v-model="name"
            :error="fieldErrors.name"
          />
        </div>

        <div class="space-y-3">
          <AtomsButton
            type="button"
            variant="primary"
            class="w-full"
            :loading="loading.echo"
            :disabled="loading.echo || loading.laravel"
            @click="handleSubmit('echo')"
          >
            Echo APIで登録
          </AtomsButton>
          <AtomsButton
            type="button"
            variant="secondary"
            class="w-full"
            :loading="loading.laravel"
            :disabled="loading.echo || loading.laravel"
            @click="handleSubmit('laravel')"
          >
            Laravel APIで登録
          </AtomsButton>
        </div>

        <div class="text-center">
          <NuxtLink to="/login" class="text-blue-600 hover:text-blue-800">
            既にアカウントをお持ちの方はこちら
          </NuxtLink>
        </div>
      </div>
    </MoleculesCard>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  middleware: 'auth',
});

const userApi = useUserApi();
const router = useRouter();
const email = ref('');
const password = ref('');
const name = ref('');
const error = ref('');
const fieldErrors = ref<{
  email?: string;
  password?: string;
  name?: string;
}>({});
const loading = ref<{ echo: boolean; laravel: boolean }>({
  echo: false,
  laravel: false,
});

onMounted(() => {
  // 既にログイン済みの場合はリダイレクト
  const token = userApi.getToken();
  if (token) {
    router.push('/profile');
  }
});

const validateForm = () => {
  const errors: typeof fieldErrors.value = {};

  if (!email.value) {
    errors.email = 'メールアドレスは必須です';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
    errors.email = '有効なメールアドレスを入力してください';
  }

  if (!password.value) {
    errors.password = 'パスワードは必須です';
  } else if (password.value.length < 8) {
    errors.password = 'パスワードは最低8文字必要です';
  }

  if (!name.value) {
    errors.name = '名前は必須です';
  } else if (name.value.length > 255) {
    errors.name = '名前は255文字以内で入力してください';
  }

  fieldErrors.value = errors;
  return Object.keys(errors).length === 0;
};

const handleSubmit = async (apiType: 'echo' | 'laravel') => {
  error.value = '';
  fieldErrors.value = {};

  if (!validateForm()) {
    return;
  }

  loading.value[apiType] = true;

  try {
    await userApi.register(
      {
        email: email.value,
        password: password.value,
        name: name.value,
      },
      apiType
    );
    await router.push('/profile');
  } catch (err: any) {
    error.value = `${apiType === 'echo' ? 'Echo' : 'Laravel'} API: ${err.message || '登録に失敗しました'}`;
  } finally {
    loading.value[apiType] = false;
  }
};
</script>
