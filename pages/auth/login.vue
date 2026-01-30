<script setup lang="ts">
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import useStore from "~/composables/useStore";

type FromLogin = {
  email: string;
  password: string;
};

const formLogin = ref<FromLogin>({
  email: "",
  password: "",
});

const { fetch: refreshSession } = useUserSession();

const { toggleLoading, toggleError, showError, showMessage, isLoading } =
  useStore();

const onSubmit = async () => {
  try {
    toggleLoading(true);
    await $fetch("/api/auth/login", {
      method: "POST",
      body: formLogin.value,
    });
    showMessage({
      title: "Login Successfully",
    });

    await refreshSession();

    await navigateTo("/", { external: true });
  } catch (error) {
    const err = handleError(error);
    showError(err);
    // showMessage({
    //   title: "invalid passwaord",
    // });
    // console.log(error.response);
    // console.log(error.response._data);
  } finally {
    toggleLoading(false);
  }
};
</script>

<template>
  <div class="flex flex-col justify-center items-center min-h-screen">
    <Card class="flex flex-col gap-4 w-full max-w-md">
      <CardHeader>
        <CardTitle>Login </CardTitle>
        <CardDescription>
          Enter your email below to create your account
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form action="" @submit.prevent="onSubmit">
          <FieldGroup class="flex flex-col gap-4">
            <Field>
              <FieldLabel for="email"> Email </FieldLabel>
              <Input
                id="email"
                type="email"
                placeholder="Enter your email"
                required
                v-model="formLogin.email"
              />
            </Field>
            <Field>
              <FieldLabel for="password"> Password </FieldLabel>
              <Input
                id="password"
                type="password"
                required
                placeholder="Enter your password"
                v-model="formLogin.password"
              />
            </Field>
            <Field>
              <AuthSocialButton
                label="Google"
                icon="flat-color-icons:google"
              ></AuthSocialButton>
            </Field>
            <Field class="flex flex-col gap-4">
              <Button type="submit" :disable="isLoading"> Login </Button>
              <FieldDescription class="text-center">
                Don't have an account?
                <NuxtLink to="/auth/register" class="hover:underline">
                  Register</NuxtLink
                >
              </FieldDescription>
            </Field>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  </div>
</template>
