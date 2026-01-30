<script setup lang="ts">
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";

type FromRegister = {
  name: string;
  email: string;
  password: string;
};

const formRegister = ref<FromRegister>({
  name: "",
  email: "",
  password: "",
});

const onSubmit = async () => {
  try {
    await $fetch("/api/auth/register", {
      method: "POST",
      body: formRegister.value,
    });
    navigateTo("/");
  } catch (error) {
    console.log("Registration error:", error);
  }
};
</script>

<template>
  <div class="flex flex-col justify-center items-center min-h-screen">
    <Card class="flex flex-col gap-4 w-full max-w-md">
      <CardHeader>
        <CardTitle>Register</CardTitle>
        <CardDescription>
          Enter your email below to create your account
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form @submit.prevent="onSubmit" action="">
          <FieldGroup class="flex flex-col gap-4">
            <Field>
              <FieldLabel for="name"> Username </FieldLabel>
              <Input
                id="name"
                placeholder="Enter your username"
                required
                v-model="formRegister.name"
              />
            </Field>
            <Field>
              <FieldLabel for="email"> Email </FieldLabel>
              <Input
                id="email"
                type="email"
                placeholder="Enter your email"
                required
                v-model="formRegister.email"
              />
            </Field>
            <Field>
              <FieldLabel for="password"> Password </FieldLabel>
              <Input
                id="password"
                type="password"
                required
                placeholder="Enter your password"
                v-model="formRegister.password"
              />
            </Field>
            <Field>
              <AuthSocialButton
                label="Google"
                icon="flat-color-icons:google"
              ></AuthSocialButton>
            </Field>
            <Field class="flex flex-col gap-4">
              <Button type="submit"> Register </Button>
              <FieldDescription class="text-center">
                Already have an account?
                <NuxtLink to="/auth/login" class="hover:underline">
                  Login</NuxtLink
                >
              </FieldDescription>
            </Field>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  </div>
</template>
