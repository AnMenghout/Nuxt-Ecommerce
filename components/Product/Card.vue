<template>
  <div class="">
    <card class="border p-3 shadow-none">
      <CardContent class="p-0">
        <div class="overflow-hidden rounded-md relative">
          <img :src="data.images[0].url" :alt="data.name" class="h-[200px]" />
          <div class="absolute top-2 left-2" v-if="data.isFeatured">
            <Badge variant="destructive" class="w-auto">Featured</Badge>
          </div>
          <div class="absolute top-2 right-2">
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger as-child>
                  <Button
                    size="icon"
                    class="rounded-full"
                    @click.stop="
                      () => {
                        onOpen(data);
                      }
                    "
                  >
                    <Icon name="tabler:arrows-maximize" class="h-4 w-4"></Icon>
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Preview Product</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
        </div>
      </CardContent>
      <CardFooter
        class="border-t p-4 pt-4 w-full flex-col justify-start items-start"
      >
        <h3 class="font-bold text-gray-900">{{ data.name }}</h3>
        <p class="italic text-gray-500">{{ data.category.name }}</p>
        <p class="font-medium text-foreground">${{ data.price }}</p>
        <Button
          variant="secondary"
          @click="
            () => {
              addItem(data);
            }
          "
          class="mt-4 w-full"
          >Add to Card</Button
        >
      </CardFooter>
    </card>
  </div>
  <ProductModal />
</template>

<script setup lang="ts">
import useCart from "~/composables/useCart";
import type { SafeProduct } from "~/types";

const { onOpen } = usePreviewModal();
const { addItem } = useCart();

defineProps<{
  data: SafeProduct;
}>();
</script>

<style scoped></style>
