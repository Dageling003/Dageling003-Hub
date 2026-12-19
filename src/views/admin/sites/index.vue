<script setup>
// 后台站点管理页
</script>

<template>
  <div>
    <div class="flex justify-between items-center mb-4">
      <div>
        <h2 class="text-lg font-semibold">站点管理</h2>
        <p class="text-[13px] opacity-55 mt-1">维护导航站的站点数据</p>
      </div>
      <button
        class="px-3.5 py-1.5 text-[13px] rounded-md bg-[#3b62ff] text-white"
      >
        + 新增站点
      </button>
    </div>

    <div class="flex items-center gap-2.5 mb-3.5 flex-wrap">
      <input
        placeholder="搜索名称…"
        class="px-2.5 py-1.5 text-[13px] border border-gray-200 dark:border-[#30363d] rounded-md outline-none bg-transparent"
      />
      <select
        class="px-2.5 py-1.5 text-[13px] border border-gray-200 dark:border-[#30363d] rounded-md bg-transparent outline-none"
      >
        <option>全部分类</option>
      </select>
    </div>

    <div
      class="rounded-lg border border-gray-200 dark:border-[#30363d] overflow-hidden bg-white dark:bg-[#161b22]"
    >
      <table class="w-full text-[13px] border-collapse">
        <thead>
          <tr class="bg-[#fafbfc] dark:bg-[#1c2128]">
            <th
              class="p-2.5 text-left font-semibold opacity-80 border-b border-gray-100 dark:border-[#30363d]"
            >
              名称
            </th>
            <th
              class="p-2.5 text-left font-semibold opacity-80 border-b border-gray-100 dark:border-[#30363d]"
            >
              分类
            </th>
            <th
              class="p-2.5 text-left font-semibold opacity-80 border-b border-gray-100 dark:border-[#30363d]"
            >
              标签
            </th>
            <th
              class="p-2.5 text-left font-semibold opacity-80 border-b border-gray-100 dark:border-[#30363d]"
            >
              操作
            </th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="n in 8"
            :key="n"
            class="hover:bg-gray-50 dark:hover:bg-[#1c2128]"
          >
            <td class="p-2.5 border-b border-gray-100 dark:border-[#30363d]">
              站点名称 {{ n }}
            </td>
            <td class="p-2.5 border-b border-gray-100 dark:border-[#30363d]">
              开发工具
            </td>
            <td class="p-2.5 border-b border-gray-100 dark:border-[#30363d]">
              #开源
            </td>
            <td
              class="p-2.5 border-b border-gray-100 dark:border-[#30363d] space-x-3"
            >
              <a class="text-[#3b62ff] cursor-pointer">编辑</a>
              <a class="text-[#3b62ff] cursor-pointer">删除</a>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="flex items-center justify-end gap-2 py-3.5 text-[13px]">
      <span class="opacity-60">共 128 条</span>
      <button
        class="px-2.5 py-1 border border-gray-200 dark:border-[#30363d] rounded"
      >
        上一页
      </button>
      <span class="font-semibold">1</span>
      <button
        class="px-2.5 py-1 border border-gray-200 dark:border-[#30363d] rounded"
      >
        下一页
      </button>
    </div>
  </div>
</template>

<style scoped></style>
