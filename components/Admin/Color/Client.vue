<template>
  <div class="flex items-center justify-between">
    <Header title="Colors" description="Manage Colors" @click="navigateTo('/')">
    </Header>
    <NuxtLink to="/admin/colors/new">
      <Button>
        <Icon name="tabler:plus" class="mr-2 h-4 w-4"></Icon>
        Add new
      </Button>
    </NuxtLink>
  </div>
  <DataTable
    v-if="status !== 'pending'"
    :columns="columns"
    :data="colors ? colors : []"
    column-to-search="name"
  ></DataTable>
</template>

<script setup lang="ts">
import { columns } from "@/components/Admin/Color/column";

const { data: colors, status } = await useFetch("/api/admin/colors", {
  key: "colors",
  transform: (colors) => {
    return colors.map((item) => {
      return {
        id: item.id,
        name: item.name,
        value: item.value,
        createdAt: useDateFormat(new Date(item.createdAt), "MMM D YYYY").value,
      };
    });
  },
});
</script>

<style scoped></style>
