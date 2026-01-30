<template>
  <Modal :is-show-modal="isOpen" @on-close="onClose">
    <div
      class="grid w-full grid-cols-1 items-start gap-x-6 gap-y-8 sm:grid-cols-12 lg:gap-x-8"
      v-if="selectProduct"
    >
      <div class="sm:col-span-4 lg:col-span-5">
        <Carousel class="w-full">
          <CarouselContent>
            <CarouselItem v-for="(image, i) in selectProduct.images" :key="i">
              <div
                class="aspect-square relative overflow-hidden rounded-lg border bg-white"
              >
                <img
                  :src="image.url"
                  :alt="selectProduct.name"
                  class="h-full w-full object-cover object-center"
                />
              </div>
            </CarouselItem>
          </CarouselContent>

          <div class="hidden sm:block">
            <CarouselPrevious class="previous-btn" />
            <CarouselNext class="next-btn" />
          </div>
        </Carousel>
      </div>

      <div class="sm:col-span-8 lg:col-span-7">
        <ProductInfo :data="selectProduct" />
      </div>
    </div>
  </Modal>
</template>

<script setup lang="ts">
const { isOpen, onClose, selectProduct } = usePreviewModal();
</script>
<style scoped>
.previous-btn {
  left: calc(50% - 40px);
  top: calc(100% + 40px);
}
.next-btn {
  left: 50%;
  top: calc(100% + 40px);
}
</style>
