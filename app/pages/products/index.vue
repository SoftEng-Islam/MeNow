<script setup lang="ts">
import { shoes, shoeById, collections, type Shoe } from "~/lib/shoes";

useSeoMeta({ title: "All products — MeNow" });

const route = useRoute();
const search = ref((route.query.q as string) || "");

const brandFilter = computed(() => (route.query.brand as string) || "");
const collectionFilter = computed(() => (route.query.collection as string) || "");

const filtered = computed<Shoe[]>(() => {
	let list = shoes;
	const q = search.value.trim().toLowerCase();
	if (q) {
		list = list.filter(s =>
			s.name.toLowerCase().includes(q) || s.brand.toLowerCase().includes(q),
		);
	}
	if (brandFilter.value) {
		const slugify = (s: string) =>
			s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
		list = list.filter(s => slugify(s.brand) === brandFilter.value);
	}
	if (collectionFilter.value) {
		const members = new Set(
			(collectionItems.value).map(s => s.id),
		);
		list = list.filter(s => members.has(s.id));
	}
	return list;
});

const collectionItems = computed(() => {
	if (!collectionFilter.value) return [];
	const col = collections.find(c => c.slug === collectionFilter.value);
	return (col?.items ?? []).map(id => shoeById(id)).filter(Boolean) as Shoe[];
});
</script>

<template>
	<div class="mx-auto max-w-7xl px-4 py-10 sm:px-6">
		<header class="mb-8">
			<h1 class="font-heading text-3xl font-bold tracking-tight">All footwear</h1>
			<p class="mt-1 text-sm text-muted-foreground">
				{{ filtered.length }} styles — authenticated, sized right, exchangeable.
			</p>
		</header>
		<ProductGrid :products="filtered" />
	</div>
</template>
