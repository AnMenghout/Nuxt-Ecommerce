<template>
  <section class="bg-rose-100 background_cover">
    <div class="relative isolate px-6 pt-4 lg:px-8">
      <div class="mx-auto max-w-5xl py-16 sm:py32">
        <div class="hidden sm:mb-8 sm:flex sm:justify-center">
          <div
            class="relative flex items-center justify-center gap-x-2 rounded-full px-4 py-1 text-sm leading-6 text-gray-700 ring-1 ring-inset ring-green-400 hover:ring-green-500 transition-colors w-fit mx-auto"
          >
            <span> Announcing our next summer products </span>
            <NuxtLink
              class="font-bold text-gray-900 flex items-center"
              to="/products"
            >
              <span class="absolute inset-0" aria-hidden="true" />
              Explore Products
              <span class="ml-1" aria-hidden="true">&rarr;</span>
            </NuxtLink>
          </div>
        </div>
        <div class="text-center">
          <h1
            class="text-4xl font-bold tracking-tight text-foreground sm:text-6xl"
          >
            Summer style are finally here
          </h1>
          <p class="mt-6 text-lg leading-8 text-foreground">
            Stay home & get your daily needs from our shop
          </p>
          <div class="mt-10 flex items-center justify-center gap-6">
            <Button @click="navigateTo('/products')">Shop Collection</Button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts"></script>

<style scoped>
.background_cover {
  background: url("/assets/image/backgroundCover.png") no-repeat center;

  background-size: cover;

  width: 100%;
  min-height: 500px;
}
</style>
