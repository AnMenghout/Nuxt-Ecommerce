<template>
  <div class="flex-col">
    <div class="flex-1 space-y-4 p-8 pt-6">
      <Header title="Dashboard" description="Overview of your store" />
      <Separator />
      <div class="grid gap-4 grid-cols-3">
        <Card>
          <CardHeader
            class="flex flex-row items-center justify-between space-y-0 pb-2"
          >
            <CardTitle class="text-sm font-medium"> Total Revenue </CardTitle>
            <Icon
              name="tabler:currency-dollar"
              class="h-8 w-8 text-muted-foreground"
            />
          </CardHeader>
          <CardContent>
            <div class="text-2xl font-bold" v-if="data?.totalRevenue">
              {{ formatter.format(data.totalRevenue) }}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader
            class="flex flex-row items-center justify-between space-y-0 pb-2"
          >
            <CardTitle class="text-sm font-medium"> Sales </CardTitle>
            <Icon
              name="tabler:credit-card"
              class="h-8 w-8 text-muted-foreground"
            />
          </CardHeader>
          <CardContent>
            <div class="text-2xl font-bold" v-if="data?.salesCount">
              +{{ data.salesCount }}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader
            class="flex flex-row items-center justify-between space-y-0 pb-2"
          >
            <CardTitle class="text-sm font-medium">
              Products in Stock
            </CardTitle>
            <Icon name="tabler:archive" class="h-8 w-8 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div class="text-2xl font-bold" v-if="data?.stockCount">
              {{ data.stockCount }}
            </div>
          </CardContent>
        </Card>
      </div>
      <Card v-if="data?.graphData" class="w-full">
        <CardHeader>
          <CardTitle>Overview</CardTitle>
        </CardHeader>
        <CardContent class="pl-2">
          <Overview :data="data?.graphData" />
        </CardContent>
      </Card>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  middleware: "admin",
});

const { data, status } = await useFetch<any>("/api/admin/analytics", {
  lazy: true,
});

const formatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});
</script>

<style scoped></style>
