<script setup lang="ts">
import { shoeById, shoes, type Shoe } from "~/lib/shoes";
import { useCatalogStore } from "~/stores/catalog";

const props = defineProps<{ shoe: Shoe }>();

const catalog = useCatalogStore();

const alsoViewed = computed(() =>
	shoes.filter(s => s.category === props.shoe.category && s.id !== props.shoe.id).slice(0, 6),
);
const moreFromBrand = computed(() =>
	shoes.filter(s => s.brand === props.shoe.brand && s.id !== props.shoe.id).slice(0, 6),
);
const recentlyViewed = computed(() =>
	catalog.recentlyViewed
		.map(id => shoeById(id))
		.filter((s): s is Shoe => !!s && s.id !== props.shoe.id)
		.slice(0, 6),
);
</script>

<template>
	<div class="space-y-8">
		<ProductShoeRail v-if="alsoViewed.length" title="Customers also viewed" :items="alsoViewed" />
		<ProductShoeRail v-if="moreFromBrand.length" title="More from this brand" :items="moreFromBrand" />
		<ProductShoeRail v-if="recentlyViewed.length" title="Recently viewed" :items="recentlyViewed" />
	</div>
</template>
