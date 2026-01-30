<script setup lang="ts">
const props = defineProps<{
  color: {
    id: string;
  };
}>();

function copy(id: string) {
  navigator.clipboard.writeText(id);
  showMessage({
    title: "color Id Copied",
  });
}
const { showMessage, showError, toggleLoading } = useStore();

const isAlertShowModal = ref(false);

const deleteColor = async () => {
  try {
    toggleLoading(true);
    const data = await $fetch(`/api/admin/colors/${props.color.id}`, {
      method: "DELETE",
    });
    showMessage({
      // title: toastMessgae.value,
      title: "Color deleted!",
    });
    refreshNuxtData("colors");
  } catch (error) {
    const err = handleError(error);
    showError(err);
  } finally {
    toggleLoading(false);
  }
};
</script>

<template>
  <DropdownMenu>
    <DropdownMenuTrigger as-child>
      <Button variant="ghost" class="w-8 h-8 p-0">
        <span class="sr-only">Open meun</span>
        <Icon name="tabler:dots-vertical" class="w-4 h-4"></Icon>
      </Button>
    </DropdownMenuTrigger>
    <DropdownMenuContent align="end">
      <DropdownMenuItem @click="copy(color.id)">
        <Icon name="tabler:copy" class="w-4 h-4 mr-2"></Icon>
        <span>Copy ID</span>
      </DropdownMenuItem>
      <DropdownMenuItem @click="navigateTo(`/admin/colors/${color.id}`)">
        <Icon name="tabler:edit" class="w-4 h-4 mr-2"></Icon>
        <span>Edit </span>
      </DropdownMenuItem>
      <DropdownMenuItem @click="isAlertShowModal = !isAlertShowModal">
        <Icon name="tabler:trash" class="w-4 h-4 mr-2"></Icon>
        <span>Delete </span>
      </DropdownMenuItem>
    </DropdownMenuContent>
  </DropdownMenu>
  <AlertModal
    @on-confirm="deleteColor"
    v-if="isAlertShowModal"
    :is-open="isAlertShowModal"
    @on-close="isAlertShowModal = !isAlertShowModal"
  ></AlertModal>
</template>
