<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import SearchBox from "@/components/nav/SearchBox.vue";
import CategoryTabs from "@/components/nav/CategoryTabs.vue";
import TagList from "@/components/nav/TagList.vue";
import SiteGrid from "@/components/nav/SiteGrid.vue";
import { useSiteStore } from "@/store/modules/sites";

const store = useSiteStore();
const searchRef = ref(null);

function onKey(e) {
  // 已在输入框内不拦截
  if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
  // 数字 1-9 直接打开对应卡片
  if (/^[1-9]$/.test(e.key)) {
    const item = store.filtered[Number(e.key) - 1];
    if (item) window.open(item.url, "_blank");
    return;
  }
  // 其余可打印字符 → 聚焦搜索
  if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
    searchRef.value?.focus();
  }
}

onMounted(() => window.addEventListener("keydown", onKey));
onUnmounted(() => window.removeEventListener("keydown", onKey));
</script>

<template>
  <div class="home pb-8">
    <SearchBox ref="searchRef" />
    <CategoryTabs />
    <TagList />
    <SiteGrid :sites="store.filtered" />
  </div>
</template>

<style scoped></style>
