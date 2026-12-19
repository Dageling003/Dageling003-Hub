<script setup>
defineProps({ collapsed: { type: Boolean, default: false } });
const menus = [
  { path: "/admin/dashboard", name: "概览", icon: "📊" },
  { path: "/admin/sites", name: "站点管理", icon: "🔗" },
];
</script>

<template>
  <aside
    class="shrink-0 bg-white dark:bg-[#161b22] border-r border-gray-200 dark:border-[#30363d] transition-all duration-200"
    :class="collapsed ? 'w-16' : 'w-[220px]'"
  >
    <div
      class="h-14 flex items-center justify-center font-bold border-b border-gray-200 dark:border-[#30363d]"
    >
      {{ collapsed ? "V" : "Van Nav Admin" }}
    </div>
    <nav class="p-2.5 flex flex-col gap-1">
      <router-link
        v-for="m in menus"
        :key="m.path"
        :to="m.path"
        class="flex items-center gap-2.5 px-3 py-2 rounded-md text-sm whitespace-nowrap"
        active-class="!bg-indigo-50 !text-[#3b62ff] dark:!bg-[#1f2d4d] dark:!text-[#79b0ff] font-semibold"
      >
        <span>{{ m.icon }}</span>
        <span v-show="!collapsed">{{ m.name }}</span>
      </router-link>
    </nav>
  </aside>
</template>

<style scoped></style>
