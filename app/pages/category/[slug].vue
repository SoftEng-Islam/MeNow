<script setup lang="ts">
import { shoes, categories, type ShoeCategory } from "~/lib/shoes";

const route = useRoute();
const slug = route.params.slug as string;

const category = computed(() =>
	categories.find(c => c.slug === slug),
);

useSeoMeta({
	title: () => (category.value ? `${category.value.label} — MeNow` : "Category — MeNow"),
});

const products = computed(() =>
	shoes.filter(s => s.category === (slug as ShoeCategory)),
);
</script>

<template>
	<div class="mx-auto max-w-7xl px-4 py-10 sm:px-6">
		<header v-if="category" class="mb-8">
			<UIcon :name="category.icon" class="mb-2 h-6 w-6 text-primary" />
			<h1 class="font-heading text-3xl font-bold tracking-tight">{{ category.label }}</h1>
			<p class="mt-1 text-sm text-muted-foreground">
				{{ products.length }} styles curated for this category.
			</p>
		</header>
		<header v-else class="mb-8">
			<h1 class="font-heading text-3xl font-bold tracking-tight capitalize">{{ slug }}</h1>
		</header>
		<ProductGrid :products="products" />
	</div>
</template>
