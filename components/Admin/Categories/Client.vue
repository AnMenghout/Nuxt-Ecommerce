<template>
  <div class="flex items-center justify-between">
    <Header
      title="Categories"
      description="Manage Categories"
      @click="navigateTo('/')"
    >
    </Header>
    <NuxtLink to="/admin/categories/new">
      <Button>
        <Icon name="tabler:plus" class="mr-2 h-4 w-4"></Icon>
        Add new
      </Button>
    </NuxtLink>
  </div>
  <DataTable
    v-if="status !== 'pending'"
    :columns="columns"
    :data="categories ? categories : []"
    column-to-search="name"
  ></DataTable>
</template>

<script setup lang="ts">
import { columns } from "@/components/Admin/Categories/column";

const { data: categories, status } = await useFetch("/api/admin/categories", {
  key: "categories",
  transform: (categories) => {
    return categories.map((item) => {
      return {
        id: item.id,
        name: item.name,
        createdAt: useDateFormat(new Date(item.createdAt), "MMM D YYYY").value,
      };
    });
  },
});
</script>

<style scoped></style>
