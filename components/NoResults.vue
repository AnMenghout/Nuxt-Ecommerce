<template>
  <div
    class="flex flex-col justify-center items-center h-full w-full space-y-3"
  >
    <div class="flex items-center justify-center text-neutral-500">
      No results found!
    </div>
    <Button variant="outline" @click="navigateTo('/products')"
      >Clear Filter</Button
    >
  </div>
</template>

<script setup lang="ts"></script>

<style scoped></style>
