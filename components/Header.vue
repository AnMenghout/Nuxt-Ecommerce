<template>
  <div class="flex items-center justify-between">
    <div class="">
      <h2 class="text-3xl font-bold tracking-tight">{{ title }}</h2>
      <p class="text-sm text-muted-foreground">{{ description }}</p>
    </div>
    <slot name="action"></slot>
  </div>
</template>

<script setup lang="ts">
interface HeaderProps {
  title: string;
  description: string;
}
defineProps<HeaderProps>();
</script>

<style scoped></style>
