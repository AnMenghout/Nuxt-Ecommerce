<template>
  <card>
    <CardContent class="p-0">
      <div class="grid gap-4 p-4 pt-4 w-full">
        <div class="min-h-[170px] overflow-hidden rounded-md relative">
          <Skeleton
            class="min-h-[170px] transition-all hover:scale-105 bg-foreground/20"
          />

          <div class="absolute top-2 left-2">
            <Skeleton class="size-8 rounded-full" />
          </div>
          <div class="absolute top-2 right-2">
            <Skeleton class="size-8 rounded-full" />
          </div>
          <Skeleton class="h-4 w-[90%] bg-foreground/20 mt-4" />
          <Skeleton class="h-4 w-[90%] bg-foreground/20 mt-4" />
        </div>
      </div>
    </CardContent>
    <CardFooter class="border-t p-4 pt-4 w-full justify-between">
      <Skeleton class="h-4 w-[200px] bg-foreground/20" />
    </CardFooter>
  </card>
</template>

<script setup lang="ts">
import { Skeleton } from "@/components/ui/skeleton";
</script>

<style scoped></style>
