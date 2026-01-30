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
      <FormField v-slot="{ componentField }" name="value">
        <FormItem>
          <FormLabel>Product Code</FormLabel>
          <FormControl>
            <Input
              placeholder="XL"
              :disabled="isLoading"
              v-bind="componentField"
            />
          </FormControl>
          <FormDescription />
          <FormMessage />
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

const { isLoading, showMessage, showError, toggleLoading } = useStore();
const route = useRoute();

const productId = (route.params as RouteParams).productId;
const isEditing = ref(productId !== "new");

const title = ref(isEditing.value ? "Edit Product" : "Create Product");
const description = ref(isEditing.value ? "Edit Product" : "Add a new Product");
const toastMessgae = ref(isEditing.value ? "Product updated" : "Product Added");
const action = ref(isEditing.value ? "Save Change" : "Create Product");
const isAlertShowModal = ref(false);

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
    if (newData) {
      form.setValues({
        name: newData.name,
        value: newData.value,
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
