<script setup>
defineEmits(["toggle"]);
</script>

<template>
  <header
    class="h-14 shrink-0 px-5 flex items-center justify-between border-b border-gray-200 dark:border-[#30363d] bg-white dark:bg-[#161b22]"
  >
    <div class="flex items-center gap-3">
      <button class="text-lg" @click="$emit('toggle')">☰</button>
      <span class="font-semibold">后台管理</span>
    </div>
    <div class="flex items-center gap-3">
      <input
        placeholder="搜索..."
        class="w-[180px] px-2.5 py-1.5 text-sm border border-gray-200 dark:border-[#30363d] rounded-md outline-none bg-transparent"
      />
      <div
        class="w-[30px] h-[30px] rounded-full bg-indigo-50 dark:bg-[#1f2d4d] text-[#3b62ff] dark:text-[#79b0ff] flex items-center justify-center text-[13px] font-semibold"
      >
        A
      </div>
    </div>
  </header>
</template>

<style scoped></style>
