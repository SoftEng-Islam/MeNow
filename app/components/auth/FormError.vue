<!--
FormError

	Form-level error banner. Renders nothing when there is no message.

	Usage:
		<FormError :message="formError" />
-->
<script lang="ts" setup>
withDefaults(
	defineProps<{
		message?: string;
	}>(),
	{ message: "" },
);
</script>

<template>
	<UAlert
		v-if="message"
		role="alert"
		color="error"
		variant="subtle"
		icon="i-lucide-circle-alert"
		:description="message"
	/>
</template>
