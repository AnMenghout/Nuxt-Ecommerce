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
              placeholder="Color Name"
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
          <FormLabel>Value</FormLabel>
          <FormControl>
            <Input
              type="color"
              placeholder="#000000"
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
    @on-confirm="deleteColor"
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

const colorId = (route.params as RouteParams).colorId;
const isEditing = ref(colorId !== "new");

const title = ref(isEditing.value ? "Edit Color" : "Create Color");
const description = ref(isEditing.value ? "Edit Color" : "Add a new Color");
const toastMessgae = ref(isEditing.value ? "Color updated" : "Color Added");
const action = ref(isEditing.value ? "Save Change" : "Create Color");
const isAlertShowModal = ref(false);

const { data: currentColor } = await useFetch(`/api/admin/colors/${colorId}`, {
  server: false,
  immediate: isEditing.value,
});

const formschema = toTypedSchema(colorSchema);

const form = useForm({
  validationSchema: formschema,
  initialValues: {
    name: "",
    value: "#000000",
  },
});

watch(
  currentColor,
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
    title.value = "Create Color";
    description.value = "Add a new Color";
    action.value = "Create Color";
    toastMessgae.value = "Color Added";
  }
});

const onSubmit = form.handleSubmit(async (values) => {
  try {
    toggleLoading(true);
    const url = isEditing.value
      ? `/api/admin/colors/${colorId}`
      : "/api/admin/colors";

    const method = isEditing.value ? "PATCH" : "POST";

    await $fetch(url, {
      method: method,
      body: values,
    });

    showMessage({ title: toastMessgae.value });
    await navigateTo("/admin/colors");
  } catch (error) {
    showError(handleError(error));
  } finally {
    toggleLoading(false);
  }
});

const deleteColor = async () => {
  try {
    toggleLoading(true);
    await $fetch(`/api/admin/colors/${colorId}`, { method: "DELETE" });
    showMessage({ title: "Color deleted!" });
    await navigateTo("/admin/colors");
  } catch (error) {
    showError(handleError(error));
  } finally {
    toggleLoading(false);
  }
};
</script>

<style scoped></style>
