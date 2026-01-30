<template>
  <NuxtLoadingIndicator></NuxtLoadingIndicator>
  <Toaster />
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
<script lang="ts" setup>
import Toaster from "./components/ui/toast/Toaster.vue";
</script>
