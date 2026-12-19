<script setup>
// 登录页布局，先不做逻辑
import { ref } from "vue";

const username = ref("");
const password = ref("");
</script>

<template>
  <div
    class="w-[320px] p-7 bg-white dark:bg-[#161b22] border border-gray-200 dark:border-[#30363d] rounded-xl flex flex-col gap-3"
  >
    <h2 class="text-center text-lg font-semibold mb-2">登录后台</h2>
    <input
      v-model="username"
      placeholder="用户名"
      class="px-2.5 py-2 border border-gray-200 dark:border-[#30363d] rounded-md outline-none bg-transparent"
    />
    <input
      v-model="password"
      placeholder="密码"
      type="password"
      class="px-2.5 py-2 border border-gray-200 dark:border-[#30363d] rounded-md outline-none bg-transparent"
    />
    <button class="py-2 rounded-md bg-[#3b62ff] text-white">登录</button>
  </div>
</template>

<style scoped></style>
