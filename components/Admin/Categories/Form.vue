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
              placeholder="Category Name"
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
    @on-confirm="deleteCategory"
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

const title = ref("Edit Category");
const description = ref("Edit Category");
const toastMessgae = ref("Category updated");
const action = ref("Save Change");
const isEditing = ref(true);
const isAlertShowModal = ref(false);
const route = useRoute();
const { data: currentCategory } = await useFetch(
  `/api/admin/categories/${(route.params as RouteParams).categoryId}`,
);

watchEffect(() => {
  if (!currentCategory.value) {
    title.value = "create category";
    description.value = "Add a new category";
    action.value = "create category";
    toastMessgae.value = "category Added";
    isEditing.value = false;
  }
});

const formschema = toTypedSchema(categorySchema);

const form = useForm({
  validationSchema: formschema,
  initialValues: currentCategory.value || {
    name: "",
  },
});

const onSubmit = form.handleSubmit(async (values) => {
  try {
    toggleLoading(true);
    if (isEditing.value) {
      await $fetch(
        `/api/admin/categories/${(route.params as RouteParams).categoryId}`,
        {
          method: "PATCH",
          body: values,
        },
      );
    } else {
      const data = await $fetch("/api/admin/categories", {
        method: "POST",
        body: values,
      });
    }
    showMessage({
      title: toastMessgae.value,
    });

    await navigateTo("/admin/categories");
  } catch (error) {
    const err = handleError(error);
    showError(err);
  } finally {
    toggleLoading(false);
  }
});

const deleteCategory = async () => {
  try {
    toggleLoading(true);
    const data = await $fetch(
      `/api/admin/categories/${(route.params as RouteParams).categoryId}`,
      {
        method: "DELETE",
      },
    );
    showMessage({
      // title: toastMessgae.value,
      title: "delete category!",
    });

    await navigateTo("/admin/categories");
  } catch (error) {
    const err = handleError(error);
    showError(err);
  } finally {
    toggleLoading(false);
  }
};
</script>

<style scoped></style>
