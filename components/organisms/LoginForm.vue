<template>
  <div
    class="bg-gray-50 min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8"
  >
    <MoleculesCard class="max-w-md w-full space-y-8">
      <div>
        <h2 class="mt-6 text-center text-3xl font-extrabold text-gray-900">
          ログイン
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
          />
          <MoleculesFormField
            label="パスワード"
            type="password"
            autocomplete="current-password"
            required
            placeholder="パスワード"
            v-model="password"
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
            Echo APIでログイン
          </AtomsButton>
          <AtomsButton
            type="button"
            variant="secondary"
            class="w-full"
            :loading="loading.laravel"
            :disabled="loading.echo || loading.laravel"
            @click="handleSubmit('laravel')"
          >
            Laravel APIでログイン
          </AtomsButton>
        </div>

        <div class="text-center">
          <NuxtLink to="/register" class="text-blue-600 hover:text-blue-800">
            アカウントをお持ちでない方はこちら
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
const error = ref('');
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

const handleSubmit = async (apiType: 'echo' | 'laravel') => {
  error.value = '';
  loading.value[apiType] = true;

  try {
    await userApi.login({ email: email.value, password: password.value }, apiType);
    await router.push('/profile');
  } catch (err: any) {
    error.value = `${apiType === 'echo' ? 'Echo' : 'Laravel'} API: ${err.message || 'ログインに失敗しました'}`;
  } finally {
    loading.value[apiType] = false;
  }
};
</script>
