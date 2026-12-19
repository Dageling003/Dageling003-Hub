<script setup>
import SiteCard from "./SiteCard.vue";
import { useSiteStore } from "@/store/modules/sites";
defineProps({ sites: { type: Array, default: () => [] } });
const store = useSiteStore();
</script>

<template>
  <main>
    <div
      v-if="sites.length"
      class="grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-3.5"
    >
      <SiteCard v-for="(s, i) in sites" :key="s.name" :site="s" :index="i" />
    </div>

    <div v-else class="text-center py-20 opacity-60">
      <div class="text-4xl mb-3">🔍</div>
      <p class="text-sm">没有匹配的工，换个关键词或分类试试</p>
      <button
        class="mt-4 px-3 py-1.5 text-[13px] rounded-md border border-gray-200 dark:border-[#30363d]"
        @click="store.reset()"
      >
        重置筛选
      </button>
    </div>
  </main>
</template>

<style scoped></style>
