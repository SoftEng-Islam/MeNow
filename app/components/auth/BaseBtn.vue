<!--
BaseBtn

	Thin wrapper around UButton. Every UButton prop and event
	(type, color, variant, icon, size, block, @click, ...) passes through.

	Extra prop:
	- loadingText: label shown instead of the slot while `loading` is true

	Usage:
		<BaseBtn type="submit" block :loading="loading" loading-text="Logging in…">
			Log in
		</BaseBtn>
-->
<script lang="ts" setup>
withDefaults(
	defineProps<{
		loading?: boolean;
		loadingText?: string;
	}>(),
	{ loading: false, loadingText: "" },
);
</script>

<template>
	<UButton :loading="loading">
		<template v-if="loading && loadingText">{{ loadingText }}</template>
		<slot v-else />
	</UButton>
</template>
