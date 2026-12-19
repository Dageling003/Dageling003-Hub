<script setup>
defineProps({
  site: { type: Object, required: true },
  index: { type: Number, default: undefined },
});
</script>

<template>
  <a
    :href="site.url"
    target="_blank"
    class="group relative flex gap-3 p-3.5 rounded-xl border border-gray-200 dark:border-[#30363d] hover:border-gray-300 dark:hover:border-[#484f58] hover:-translate-y-px hover:shadow-[0_4px_14px_rgba(0,0,0,0.06)] dark:hover:shadow-none transition-all duration-200"
  >
    <span
      v-if="index !== undefined"
      class="absolute top-1.5 right-2 text-[10px] text-gray-400 dark:text-gray-500 group-hover:text-[#3b62ff]"
    >
      {{ index + 1 }}
    </span>
    <div
      class="shrink-0 w-9 h-9 flex items-center justify-center text-[13px] font-bold rounded-lg bg-[#f6f8fa] dark:bg-[#161b22]"
    >
      {{ site.icon }}
    </div>
    <div class="flex-1 min-w-0">
      <div class="text-sm font-semibold pr-4">{{ site.name }}</div>
      <div class="text-xs opacity-60 mt-0.5 line-clamp-2">{{ site.desc }}</div>
      <div class="flex gap-2 mt-1.5 text-[11px] opacity-50">
        <span>{{ site.cat }}</span>
        <span v-for="t in site.tags" :key="t">{{ t }}</span>
      </div>
    </div>
  </a>
</template>

<style scoped></style>
