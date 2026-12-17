<script lang="ts" setup>
import { useForm } from "vee-validate";
import { object, string } from "zod";
import { toTypedSchema } from "@vee-validate/zod";

definePageMeta({
	layout: "auth",
	title: "Sign Up",
});

const schema = toTypedSchema(
	object({
		name: string().optional(),
		email: string()
			.min(1, "Email is required")
			.email("Invalid email address"),
		password: string().min(6, "Password must be at least 6 characters"),
	}),
);

const { defineField, errors, handleSubmit, isSubmitting } = useForm({
	validationSchema: schema,
});

const [name, nameAttrs] = defineField("name");
const [email, emailAttrs] = defineField("email");
const [password, passwordAttrs] = defineField("password");

const onSubmit = handleSubmit(async (values) => {
	console.log(values);
	// values is typed and already validated at this point
	await $fetch("/api/auth/signup", {
		method: "POST",
		body: values,
	});
});
</script>
<template>
	<form
		class="bg-primary text-primary-foreground flex flex-col items-center justify-center h-full gap-4"
		@submit.prevent="onSubmit"
	>
		<h1>Sign Up</h1>

		<input
			v-model="name"
			v-bind="nameAttrs"
			placeholder="Name (optional)"
		/>

		<input
			v-model="email"
			v-bind="emailAttrs"
			type="email"
			placeholder="Email"
		/>
		<span v-if="errors.email">{{ errors.email }}</span>

		<input
			v-model="password"
			v-bind="passwordAttrs"
			type="password"
			placeholder="Password"
		/>
		<span v-if="errors.password">{{ errors.password }}</span>

		<button type="submit" :disabled="isSubmitting">Sign up</button>
	</form>
</template>
