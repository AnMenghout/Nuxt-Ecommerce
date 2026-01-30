<template>
  <div>
    <div class="mx-auto max-w-6xl w-full my-4">
      <div class="px-4 pb-24">
        <div class="lg:grid lg:grid-cols-5 lg:gap-x-8">
          <MoblieFilter
            :sizes="sizes"
            :colors="colors"
            :categories="categories"
          />
          <div class="hidden lg:block">
            <Filter value-key="sizeId" name="size" :data="sizes" />
            <Filter value-key="colorId" name="color" :data="colors" />
            <Filter value-key="categoryId" name="category" :data="categories" />
          </div>
          <div class="mt-6 lg:col-span-4 lg:mt-0">
            <NoResults
              v-if="status !== 'pending' && (!products || !products.length)"
            />
            <div class="grid grid-cols-3 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <template
                v-if="status !== 'pending' && products && products.length"
              >
                <ProductCard
                  v-for="item in products"
                  :key="item.id"
                  :data="item"
                />
              </template>
              <template v-else>
                <div
                  class="grid grid-cols-3 gap-4 sm:grid-cols-2 lg:grid-cols-3"
                >
                  <CardLoader v-for="i in 6" :key="i" />
                </div>
              </template>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { SafeProduct, RouteParams } from "~/types";

const route = useRoute();
const colorId = computed(() => (route.query as RouteParams).colorId);
const sizeId = computed(() => (route.query as RouteParams).sizeId);
const categoryId = computed(() => (route.query as RouteParams).categoryId);

const { data: products, status } = await useFetch<SafeProduct[]>(
  "/api/admin/products",
  {
    lazy: true,
    query: {
      categoryId: categoryId,
      colorId: colorId,
      sizeId: sizeId,
    },
  },
);

const { data: cachedSizes } = useNuxtData("sizes");
const { data: sizes, status: sizesStatus } = await useFetch(
  "/api/admin/sizes",
  {
    key: "sizes",
    default: () => {
      return cachedSizes.value || [];
    },
  },
);
const { data: cachedColors } = useNuxtData("colors");
const { data: colors, status: colorsStatus } = await useFetch(
  "/api/admin/colors",
  {
    key: "colors",
    default: () => {
      return cachedColors.value || [];
    },
  },
);
const { data: cachedCategories } = useNuxtData("categories");
const { data: categories, status: categoriesStatus } = await useFetch(
  "/api/admin/categories",
  {
    key: "categories",
    default: () => {
      return cachedCategories.value || [];
    },
  },
);
</script>

<style scoped></style>
