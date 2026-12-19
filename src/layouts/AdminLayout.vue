<script setup>
import { ref } from "vue";
import AdminNavbar from "../components/admin/AdminNavbar.vue";
import AdminSidebar from "../components/admin/AdminSidebar.vue";
const collapsed = ref(false);
</script>

<template>
  <div class="h-screen flex overflow-hidden" :class="{ '': collapsed }">
    <AdminSidebar :collapsed="collapsed" />
    <div class="flex-1 flex flex-col min-w-0">
      <AdminNavbar @toggle="collapsed = !collapsed" />
      <main class="flex-1 overflow-y-auto p-5 bg-[#f6f8fa] dark:bg-[#0d1117]">
        <router-view />
      </main>
    </div>
  </div>
</template>

<style scoped></style>
