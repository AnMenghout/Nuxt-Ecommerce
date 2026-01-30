<template>
  <div class="flex items-center justify-between">
    <Header title="Sizes" description="Manage Sizes" @click="navigateTo('/')">
    </Header>
    <NuxtLink to="/admin/sizes/new">
      <Button>
        <Icon name="tabler:plus" class="mr-2 h-4 w-4"></Icon>
        Add new
      </Button>
    </NuxtLink>
  </div>
  <DataTable
    v-if="status !== 'pending'"
    :columns="columns"
    :data="sizes ? sizes : []"
    column-to-search="name"
  ></DataTable>
</template>

<script setup lang="ts">
import { columns } from "@/components/Admin/Sizes/column";

const { data: sizes, status } = await useFetch("/api/admin/sizes", {
  key: "sizes",
  transform: (sizes) => {
    return sizes.map((item) => {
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
