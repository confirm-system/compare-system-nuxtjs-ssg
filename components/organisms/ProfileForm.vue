<template>
  <div class="container mx-auto px-6 py-12">
    <h1 class="text-3xl font-bold mb-6 text-gray-900">プロフィール</h1>

    <AtomsAlert v-if="error" type="error" class="mb-4">{{ error }}</AtomsAlert>
    <AtomsAlert v-if="success" type="success" class="mb-4">{{ success }}</AtomsAlert>

    <div v-if="pending" class="text-center text-gray-900">読み込み中...</div>

    <MoleculesCard v-else>
      <form @submit.prevent="handleSubmit" class="space-y-4">
        <MoleculesFormField
          label="ユーザー名"
          type="text"
          required
          :maxlength="255"
          v-model="name"
        />

        <div>
          <AtomsLabel html-for="email">メールアドレス</AtomsLabel>
          <AtomsInput
            id="email"
            type="email"
            readonly
            class="bg-gray-100 text-gray-600"
            :model-value="email"
          />
          <p class="mt-1 text-sm text-gray-500">メールアドレスは変更できません</p>
        </div>

        <div>
          <AtomsLabel html-for="bio">自己紹介</AtomsLabel>
          <AtomsTextarea
            id="bio"
            rows="4"
            placeholder="自己紹介を入力してください"
            v-model="bio"
          />
        </div>

        <div>
          <AtomsLabel html-for="avatar">アバター画像URL</AtomsLabel>
          <AtomsInput
            id="avatar"
            type="url"
            placeholder="アバター画像のURL"
            v-model="avatar"
          />
          <div v-if="avatar" class="mt-2">
            <img
              :src="avatar"
              alt="アバタープレビュー"
              class="max-w-[200px] max-h-[200px] rounded"
              @error="handleImageError"
            />
          </div>
        </div>

        <div class="flex gap-4 pt-4">
          <AtomsButton
            type="submit"
            variant="primary"
            :loading="updating"
            :disabled="updating"
          >
            保存
          </AtomsButton>
          <AtomsButton type="button" variant="secondary" @click="handleLogout">
            ログアウト
          </AtomsButton>
        </div>
      </form>
    </MoleculesCard>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  middleware: 'auth',
});

const userApi = useUserApi();
const router = useRouter();
const name = ref('');
const bio = ref('');
const avatar = ref('');
const email = ref('');
const error = ref('');
const success = ref('');
const updating = ref(false);

// プロフィール取得
const { data: profile, pending, refresh } = await useAsyncData(
  'profile',
  () => userApi.getProfile(),
  {
    retry: false,
  }
);

watch(profile, (newProfile) => {
  if (newProfile) {
    name.value = newProfile.name || '';
    email.value = newProfile.email || '';
    bio.value = newProfile.bio || '';
    avatar.value = newProfile.avatar || '';
  }
});

const handleImageError = (e: Event) => {
  const target = e.target as HTMLImageElement;
  target.src = '/default-avatar.png';
  target.onerror = null;
};

const handleSubmit = async () => {
  error.value = '';
  success.value = '';

  if (!name.value.trim()) {
    error.value = '名前は必須です';
    return;
  }

  if (name.value.length > 255) {
    error.value = '名前は255文字以内で入力してください';
    return;
  }

  updating.value = true;

  try {
    await userApi.updateProfile({
      name: name.value.trim(),
      bio: bio.value.trim() || undefined,
      avatar: avatar.value.trim() || undefined,
    });
    success.value = 'プロフィールを更新しました';
    await refresh();
    setTimeout(() => {
      success.value = '';
    }, 3000);
  } catch (err: any) {
    error.value = err.message || 'プロフィールの更新に失敗しました';
  } finally {
    updating.value = false;
  }
};

const handleLogout = async () => {
  if (confirm('ログアウトしますか？')) {
    await userApi.logout();
    await router.push('/');
  }
};
</script>
