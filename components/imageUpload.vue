<template>
  <div class="mb-4 flex items-center gap-4">
    <div
      class="relative w-[200px] h-[200px] rounded-md overflow-hidden"
      v-for="(url, i) in value"
      :key="i"
    >
      <div class="z-10 absolute top-2 right-2">
        <Button
          :disabled="isLoading"
          type="button"
          @click="deleteImage(url)"
          variant="destructive"
          size="sm"
        >
          <Icon name="tabler:trash" class="w-4 h-4"></Icon>
        </Button>
      </div>
      <img :src="url" class="object-cover w-full h-full" alt="image" />
    </div>
  </div>
  <CldUploadWidget
    v-slot="{ open }"
    :upload-preset="uploadPreset"
    :on-upload="onUpload"
    :options="{
      clientAllowedFormats: allowedFormate,
      multiple: false,
      maxFiles: 3,
    }"
  >
    <Button
      type="button"
      @click="open"
      variant="secondary"
      :disabled="isLoading"
    >
      <Icon name="tabler:cloud-upload" class="mr-2 h-4 w-4"></Icon>
      Upload an image</Button
    >
  </CldUploadWidget>
</template>

<script setup lang="ts">
import { any } from "zod";

interface Result {
  info: {
    secure_url: string;
  };
}

interface uplodadImageProps {
  value: string[];
  allowedFormate: string[];
}
defineProps<uplodadImageProps>();

const {
  public: { uploadPreset },
} = useRuntimeConfig();

const { isLoading, showError, showMessage, toggleLoading } = useStore();

const emits = defineEmits(["onChange", "onRemove"]);

const onUpload = (result: Ref<Result>) => {
  console.log(result.value);
  emits("onChange", result.value.info.secure_url);
};

const deleteImage = async (url: string) => {
  try {
    toggleLoading(true);
    const resourceName = getResourceName(url);
    await $fetch(`/api/admin/cloudinary/${resourceName}`, {
      method: "DELETE",
    });
    showMessage({
      title: "Image Deleted",
    });
    emits("onRemove", url);
  } catch (err: any) {
    const error = handleError(err);
    showError(error);
  } finally {
    toggleLoading(false);
  }
};
</script>

<style scoped></style>
