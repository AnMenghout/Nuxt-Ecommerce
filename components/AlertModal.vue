<template>
  <Modal
    :is-show-modal="isShowModal"
    title="Are you sure?"
    description="This action cannot be undone"
    @on-close="emit('onClose')"
  >
    <div class="pt-6 space-x-2 flex items-center justify-end w-full">
      <Button :disable="isLoading" variant="outline" @click="emit('onClose')"
        >Cancel</Button
      >
      <Button
        :disable="isLoading"
        variant="destructive"
        @click="emit('onConfirm')"
        >continue</Button
      >
    </div>
  </Modal>
</template>

<script setup lang="ts">
import { boolean } from "zod";

const props = defineProps<{
  isOpen: boolean;
}>();

const { isLoading } = useStore();
const isShowModal = computed(() => props.isOpen);
const emit = defineEmits(["onConfirm", "onClose"]);
</script>

<style scoped></style>
