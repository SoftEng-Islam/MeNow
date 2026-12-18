<!--
BaseInput

	UFormField + UInput in one component, with a built-in show/hide toggle
	for password fields.

	Props:
	- v-model: the input value
	- name: field name (must match the schema key so UForm can show errors)
	- label, required
	- type: any input type; "password" enables the show/hide toggle

	Any other attribute (autocomplete, placeholder, autofocus, ...) goes to the
	UInput. The optional `hint` slot renders next to the label.

	Usage:
		<BaseInput v-model="state.email" name="email" label="Email" type="email" required />

		<BaseInput v-model="state.password" name="password" label="Password" type="password" required>
			<template #hint><NuxtLink to="/auth/forgot-password">Forgot password?</NuxtLink></template>
		</BaseInput>
-->
<script lang="ts" setup>
defineOptions({ inheritAttrs: false });

const props = withDefaults(
	defineProps<{
		name: string;
		label?: string;
		help?: string;
		type?: string;
		required?: boolean;
	}>(),
	{ label: "", help: "", type: "text", required: false },
);

const model = defineModel<string>({ default: "" });

const isPassword = computed(() => props.type === "password");
const revealed = ref(false);
const inputType = computed(() =>
	isPassword.value && revealed.value ? "text" : props.type,
);
</script>

<template>
	<UFormField :name="name" :label="label" :help="help" :required="required">
		<template v-if="$slots.hint" #hint>
			<slot name="hint" />
		</template>

		<UInput
			v-bind="$attrs"
			v-model="model"
			:type="inputType"
			class="w-full"
		>
			<template v-if="isPassword" #trailing>
				<UButton
					type="button"
					variant="link"
					color="neutral"
					size="sm"
					:icon="revealed ? 'i-lucide-eye-off' : 'i-lucide-eye'"
					:aria-label="revealed ? 'Hide password' : 'Show password'"
					@click="revealed = !revealed"
				/>
			</template>
		</UInput>
	</UFormField>
</template>
