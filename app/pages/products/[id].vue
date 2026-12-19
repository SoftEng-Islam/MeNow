<script setup lang="ts">
const route = useRoute();
await navigateTo(`/e-commerce/${route.params.id as string}`, { redirectCode: 301 });
</script>

<template>
	<div />
</template>
