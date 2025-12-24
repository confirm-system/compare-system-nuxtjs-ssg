<template>
  <header class="bg-white shadow">
    <div class="container mx-auto px-6 py-4">
      <div class="flex items-center justify-between">
        <NuxtLink to="/" class="text-2xl font-bold text-blue-600">
          Compare System
        </NuxtLink>
        <nav class="flex items-center gap-4">
          <template v-if="isAuthenticated">
            <span v-if="userName" class="text-gray-700">
              こんにちは、{{ userName }}さん
            </span>
            <NuxtLink to="/profile" class="text-blue-600 hover:text-blue-800">
              プロフィール
            </NuxtLink>
            <AtomsButton variant="secondary" size="sm" @click="handleLogout">
              ログアウト
            </AtomsButton>
          </template>
          <template v-else>
            <NuxtLink to="/login" class="text-blue-600 hover:text-blue-800">
              ログイン
            </NuxtLink>
            <NuxtLink to="/register">
              <AtomsButton variant="primary" size="sm">登録</AtomsButton>
            </NuxtLink>
          </template>
        </nav>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
const userApi = useUserApi();
const router = useRouter();
const isAuthenticated = ref(false);
const userName = ref<string | null>(null);

onMounted(() => {
  const token = userApi.getToken();
  isAuthenticated.value = !!token;

  if (token) {
    userApi
      .getCurrentUser()
      .then((user) => {
        userName.value = user.name;
      })
      .catch(() => {
        // エラー時は何もしない
      });
  }
});

const handleLogout = async () => {
  if (confirm('ログアウトしますか？')) {
    await userApi.logout();
    isAuthenticated.value = false;
    userName.value = null;
    await router.push('/');
  }
};
</script>
