<template>
  <Button type="button" @click="authenticate" variant="outline" class="w-full">
    <div class="flex items-center gap-2">
      <Icon :name="icon" class="w-4 h-4"></Icon>
      {{ label }}
    </div>
  </Button>
</template>

<script setup lang="ts">
defineProps<{
  label: string;
  icon: string;
}>();

const authenticate = () => {
  window.location.href = "/api/auth/github";
};
</script>

<style scoped></style>
