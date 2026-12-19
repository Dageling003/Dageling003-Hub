<script setup>
import { useSiteStore } from "@/store/modules/sites";
const store = useSiteStore();
</script>

<template>
  <nav class="flex gap-1.5 justify-center flex-wrap py-2.5">
    <button
      v-for="c in store.cats"
      :key="c"
      class="px-3 py-1.5 text-sm rounded-md transition-colors"
      :class="
        c === store.currentCat
          ? 'bg-indigo-50 dark:bg-[#1f2d4d] text-[#3b62ff] dark:text-[#79b0ff] font-semibold'
          : 'opacity-70 hover:bg-gray-100 dark:hover:bg-[#21262d]'
      "
      @click="store.setCat(c)"
    >
      {{ c }}
    </button>
  </nav>
</template>

<style scoped></style>
