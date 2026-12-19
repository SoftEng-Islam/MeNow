<script setup lang="ts">
const catalog = useCatalogStore();

onMounted(() => {
	catalog.hydrate();
});
</script>

<template>
	<div class="min-h-screen bg-background text-foreground">
		<SiteHeader />
		<main>
			<slot />
		</main>
		<SiteFooter />
	</div>
</template>
