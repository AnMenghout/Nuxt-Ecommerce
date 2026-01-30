<template>
  <div class="flex items-center justify-between">
    <Header
      title="Products"
      description="Manage Products"
      @click="navigateTo('/')"
    >
    </Header>
    <NuxtLink to="/admin/products/new">
      <Button>
        <Icon name="tabler:plus" class="mr-2 h-4 w-4"></Icon>
        Add new
      </Button>
    </NuxtLink>
  </div>
  <DataTable
    v-if="status !== 'pending'"
    :columns="columns"
    :data="products ? products : []"
    column-to-search="name"
  ></DataTable>
</template>

<script setup lang="ts">
import { columns } from "@/components/Admin/Products/column";
import { formatter } from "@/utils";

const { data: products, status } = await useFetch("/api/admin/products", {
  key: "products",
  transform: (products) => {
    //@ts-ignore
    return products.map((item) => {
      return {
        id: item.id,
        name: item.name,
        price: formatter.format(+item.price),
        isFeatured: item.isFeatured,
        isArchived: item.isArchived,
        category: item.category.name,
        size: item.size.value,
        color: item.color.value,
        createdAt: useDateFormat(new Date(item.createdAt), "MMM D YYYY").value,
      };
    });
  },
});
</script>

<style scoped></style>
