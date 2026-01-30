<template>
  <div class="">
    <div class="flex items-center justify-between">
      <Header
        :title="title"
        :description="description"
        @click="navigateTo('/')"
      >
      </Header>
      <Button
        @click="isAlertShowModal = !isAlertShowModal"
        v-if="isEditing"
        variant="destructive"
        size="sm"
      >
        <Icon name="tabler:trash" class="h-4 w-4"></Icon>
      </Button>
    </div>
  </div>
  <Separator class="my-4"> </Separator>
  <form @submit.prevent="onSubmit" class="space-y-8 w-full">
    <FormField v-slot="{ componentField, resetField }" name="image">
      <FormItem>
        <FormLabel>Product image</FormLabel>
        <FormControl>
          <ImageUpload
            @on-change="
              (url) =>
                resetField({ value: [...componentField.modelValue, { url }] })
            "
            @on-remove="
              (url) =>
                resetField({
                  value: [
                    ...componentField.modelValue.filter(
                      (currentImage: Image) => currentImage.url !== url,
                    ),
                  ],
                })
            "
            :value="componentField.modelValue.map((image: Image) => image.url)"
          />
        </FormControl>
        <FormDescription />
        <FormMessage />
      </FormItem>
    </FormField>
    <div class="md:grid md:grid-cols-3 gap-8">
      <FormField v-slot="{ componentField }" name="name">
        <FormItem>
          <FormLabel>Name</FormLabel>
          <FormControl>
            <Input
              placeholder="Product Name"
              :disabled="isLoading"
              v-bind="componentField"
            />
          </FormControl>
          <FormDescription />
          <FormMessage />
        </FormItem>
      </FormField>
      <FormField v-slot="{ componentField }" name="price">
        <FormItem>
          <FormLabel>Price</FormLabel>
          <FormControl>
            <Input
              type="number"
              placeholder="prouct price"
              :disabled="isLoading"
              v-bind="componentField"
            />
          </FormControl>
          <FormDescription />
          <FormMessage />
        </FormItem>
      </FormField>
      <FormField v-slot="{ componentField }" name="categoryId">
        <FormItem>
          <FormLabel>Category</FormLabel>
          <Select v-bind="componentField">
            <FormControl>
              <SelectTrigger>
                <SelectValue placeholder="Select a Category" />
              </SelectTrigger>
            </FormControl>
            <SelectContent>
              <SelectGroup>
                <SelectItem
                  v-for="category in categories"
                  :key="category.id"
                  :value="category.id"
                >
                  {{ category.name }}
                </SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
          <FormMessage />
        </FormItem>
      </FormField>
      <FormField v-slot="{ componentField }" name="colorId">
        <FormItem>
          <FormLabel>color</FormLabel>
          <Select v-bind="componentField">
            <FormControl>
              <SelectTrigger>
                <SelectValue placeholder="Select a Color" />
              </SelectTrigger>
            </FormControl>
            <SelectContent>
              <SelectGroup>
                <SelectItem
                  v-for="color in colors"
                  :key="color.id"
                  :value="color.id"
                >
                  {{ color.name }}
                </SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
          <FormMessage />
        </FormItem>
      </FormField>
      <FormField v-slot="{ componentField }" name="sizeId">
        <FormItem>
          <FormLabel>Size</FormLabel>
          <Select v-bind="componentField">
            <FormControl>
              <SelectTrigger>
                <SelectValue placeholder="Select a size" />
              </SelectTrigger>
            </FormControl>
            <SelectContent>
              <SelectGroup>
                <SelectItem
                  v-for="size in sizes"
                  :key="size.id"
                  :value="size.id"
                >
                  {{ size.name }}
                </SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
          <FormMessage />
        </FormItem>
      </FormField>
      <FormField v-slot="{ value, handleChange }" name="isArchived">
        <FormItem>
          <FormControl>
            <div
              class="flex flex-row items-start gap-x-3 space-y-0 rounded-md border p-4"
            >
              <Checkbox :checked="value" @update:checked="handleChange" />
              <div class="space-y-1 leading-none">
                <FormLabel> Archived </FormLabel>
                <FormDescription>
                  This product will not appear anywhere in the shop
                </FormDescription>
              </div>
            </div>
          </FormControl>
        </FormItem>
      </FormField>
      <FormField v-slot="{ value, handleChange }" name="isFeatured">
        <FormItem>
          <FormControl>
            <div
              class="flex flex-row items-start gap-x-3 space-y-0 rounded-md border p-4"
            >
              <Checkbox :checked="value" @update:checked="handleChange" />
              <div class="space-y-1 leading-none">
                <FormLabel> Featured </FormLabel>
                <FormDescription>
                  This product will appear in the features product section
                </FormDescription>
              </div>
            </div>
          </FormControl>
        </FormItem>
      </FormField>
    </div>
    <Button :disabled="isLoading" type="submit" class="ml-auto">
      {{ action }}
    </Button>
  </form>
  <AlertModal
    @on-confirm="deleteProduct"
    v-if="isAlertShowModal"
    :is-open="isAlertShowModal"
    @on-close="isAlertShowModal = !isAlertShowModal"
  ></AlertModal>
</template>

<script setup lang="ts">
import type { RouteParams } from "~/types";
import { toTypedSchema } from "@vee-validate/zod";
import { useForm } from "vee-validate";
import { string } from "zod";
import type { Category, Color, Size, Image } from "@prisma/client";

const { isLoading, showMessage, showError, toggleLoading } = useStore();
const route = useRoute();

const productId = (route.params as RouteParams).productId;
const isEditing = ref(productId !== "new");

const title = ref(isEditing.value ? "Edit Product" : "Create Product");
const description = ref(isEditing.value ? "Edit Product" : "Add a new Product");
const toastMessgae = ref(isEditing.value ? "Product updated" : "Product Added");
const action = ref(isEditing.value ? "Save Change" : "Create Product");
const isAlertShowModal = ref(false);

const { data: categories } = await useFetch<Category[]>(
  "/api/admin/categories",
);
const { data: colors } = await useFetch<Color[]>("/api/admin/colors");
const { data: sizes } = await useFetch<Size[]>("/api/admin/sizes");

const { data: currentProduct } = await useFetch(
  `/api/admin/products/${productId}`,
  {
    server: false,
    immediate: isEditing.value,
  },
);

const formschema = toTypedSchema(productSchema);

const form = useForm({
  validationSchema: formschema,
  initialValues: {
    name: "",
    image: [],
    price: 0,
    categoryId: "",
    colorId: "",
    sizeId: "",
    isFeatured: false,
    isArchived: false,
  },
});

watch(
  currentProduct,
  (newData) => {
    if (newData && isEditing.value) {
      form.setValues({
        name: newData.name,
        // Ensure price is a number (Prisma Decimals often come as strings)
        price: Number(newData.price),
        categoryId: newData.categoryId,
        colorId: newData.colorId,
        sizeId: newData.sizeId,
        isFeatured: newData.isFeatured,
        isArchived: newData.isArchived,
        // Map images to the format expected by your ImageUpload component
        image: newData.images.map((img: any) => ({ url: img.url })),
      });
    }
  },
  { immediate: true },
);
watchEffect(() => {
  if (!isEditing.value) {
    title.value = "Create Product";
    description.value = "Add a new Product";
    action.value = "Create Product";
    toastMessgae.value = "Product Added";
  }
});

const onSubmit = form.handleSubmit(async (values) => {
  try {
    toggleLoading(true);
    const url = isEditing.value
      ? `/api/admin/products/${productId}`
      : "/api/admin/products";

    const method = isEditing.value ? "PATCH" : "POST";

    await $fetch(url, {
      method: method,
      body: values,
    });

    showMessage({ title: toastMessgae.value });
    await navigateTo("/admin/products");
  } catch (error) {
    showError(handleError(error));
  } finally {
    toggleLoading(false);
  }
});

const deleteProduct = async () => {
  try {
    toggleLoading(true);
    // await $fetch(`/api/admin/products/${productId}`, { method: "DELETE" });
    showMessage({ title: "Product deleted!" });
    await navigateTo("/admin/products");
  } catch (error) {
    showError(handleError(error));
  } finally {
    toggleLoading(false);
  }
};
</script>

<style scoped></style>
