<template>
  <OrganismsProfileForm />
</template>

<script setup lang="ts">
definePageMeta({
  middleware: 'auth',
});
</script>
