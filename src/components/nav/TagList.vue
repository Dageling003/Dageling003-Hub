<script setup>
import { useSiteStore } from "@/store/modules/sites";
const store = useSiteStore();
</script>

<template>
  <nav class="flex gap-2 justify-center flex-wrap pt-1 pb-[18px]">
    <span
      v-for="t in store.tags"
      :key="t"
      class="text-xs px-2 py-0.5 rounded border cursor-pointer transition-colors select-none"
      :class="
        t === store.currentTag
          ? 'opacity-100 border-[#3b62ff] text-[#3b62ff] bg-indigo-50/50 dark:bg-[#1f2d4d]'
          : 'opacity-60 border-gray-200 dark:border-[#30363d] hover:opacity-100 hover:border-[#3b62ff] hover:text-[#3b62ff]'
      "
      @click="store.setTag(t)"
      >{{ t }}</span
    >
  </nav>
</template>

<style scoped></style>
