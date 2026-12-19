<script setup>
import { ref, computed } from "vue";
import { useSiteStore } from "@/store/modules/sites";
const store = useSiteStore();
const inputRef = ref(null);

const keyword = computed({
  get: () => store.keyword,
  set: (v) => store.setKeyword(v),
});
const total = computed(() => store.filtered.length);

function onEnter() {
  const first = store.filtered[0];
  if (first) window.open(first.url, "_blank");
}

// 供父组件调用：任意键聚焦
defineExpose({ focus: () => inputRef.value?.focus() });
</script>

<template>
  <section class="text-center pt-7 pb-4">
    <div
      class="max-w-[520px] mx-auto flex items-center gap-2 px-3.5 py-2.5 border border-gray-200 dark:border-[#30363d] rounded-xl bg-[#f6f8fa] dark:bg-[#161b22] focus-within:border-[#3b62ff] transition-colors"
    >
      <span class="text-sm opacity-60">🔍</span>
      <input
        ref="inputRef"
        v-model="keyword"
        placeholder="搜索工具、命令或粘贴网址…"
        class="flex-1 bg-transparent outline-none text-[15px]"
        @keydown.enter="onEnter"
        @keydown.esc="store.setKeyword('')"
      />
      <button
        v-if="keyword"
        class="text-xs opacity-50 hover:opacity-100"
        @click="store.setKeyword('')"
      >
        ✕
      </button>
    </div>
    <p class="mt-2.5 text-xs opacity-55">
      共 {{ total }} 个工具 · 回车打开第一个 · Esc 清空
    </p>
  </section>
</template>

<style scoped></style>
