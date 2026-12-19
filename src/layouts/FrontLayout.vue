<script setup>
import FrontHeader from "../components/front/FrontHeader.vue";
import FrontFooter from "../components/front/FrontFooter.vue";
</script>

<template>
  <div class="max-w-[1100px] mx-auto px-5 min-h-screen flex flex-col">
    <FrontHeader />
    <main class="flex-1"><router-view /></main>
    <FrontFooter />
  </div>
</template>

<style scoped></style>
