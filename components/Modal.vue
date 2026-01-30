<script setup lang="ts">
const props = defineProps<{
  isShowModal: boolean;
  title: string;
  description: string;
}>();

const emits = defineEmits(["onClose"]);
const isopen = computed({
  get() {
    return props.isShowModal;
  },
  set(value) {
    emits("onClose");
  },
});
</script>

<template>
  <Dialog :open="isopen" @update:open="emits('onClose')">
    <DialogContent>
      <DialogHeader>
        <DialogTitle v-if="title">{{ title }}</DialogTitle>
        <DialogDescription v-if="description">
          {{ description }}
        </DialogDescription>
      </DialogHeader>
      <div class=""><slot></slot></div>
    </DialogContent>
  </Dialog>
</template>
