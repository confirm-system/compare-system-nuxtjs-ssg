<template>
  <footer class="bg-gray-800 text-white py-6">
    <div class="container mx-auto px-6">
      <div class="flex flex-col md:flex-row justify-between items-center">
        <p class="text-sm mb-2 md:mb-0">
          &copy; {{ new Date().getFullYear() }} Compare System. All rights
          reserved.
        </p>
        <div class="flex gap-4 text-sm">
          <a href="#" class="hover:text-gray-300">利用規約</a>
          <a href="#" class="hover:text-gray-300">プライバシーポリシー</a>
        </div>
      </div>
    </div>
  </footer>
</template>
