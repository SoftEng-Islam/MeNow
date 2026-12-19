<script setup lang="ts">
import { ArrowRightIcon, BadgePercentIcon, SparklesIcon, TrophyIcon } from "lucide-vue-next";
import { Button } from "@/components/ui/button";
import type { Shoe } from "~/lib/shoes";
import type { Seller, SellerTab } from "~/lib/sellers";

const props = defineProps<{
	seller: Seller;
	products: Shoe[];
}>();

const emit = defineEmits<{ "view-all": [tab: SellerTab] }>();

const groups = computed(() => [
	{
		key: "bestsellers",
		title: "Bestsellers",
		blurb: "The pairs buyers keep coming back for.",
		icon: TrophyIcon,
		products: props.products.filter(product => product.tags.includes("bestseller")).slice(0, 4),
		tab: "products" as SellerTab,
		empty: "No bestsellers yet — the store is still building its top picks.",
	},
	{
		key: "new",
		title: "New arrivals",
		blurb: "Fresh colourways and just-landed styles.",
		icon: SparklesIcon,
		products: props.products.filter(product => product.tags.includes("new")).slice(0, 4),
		tab: "products" as SellerTab,
		empty: "No new arrivals yet. Follow the store to hear about the next drop.",
	},
	{
		key: "deals",
		title: "Flash deals",
		blurb: "Limited-time prices while stock lasts.",
		icon: BadgePercentIcon,
		products: props.products.filter(product => product.discount || product.compareAt).slice(0, 4),
		tab: "deals" as SellerTab,
		empty: "No active deals right now — check back soon.",
	},
]);
</script>

<template>
	<section class="mx-auto max-w-7xl px-4 pt-8 sm:px-6">
		<div class="mb-5 flex flex-wrap items-end justify-between gap-3">
			<div>
				<p class="text-xs font-semibold uppercase tracking-widest text-primary">Store spotlight</p>
				<h2 class="mt-1 font-heading text-2xl font-bold tracking-tight">Featured from {{ seller.name }}</h2>
			</div>
			<Button variant="outline" class="rounded-full" @click="emit('view-all', 'products')">
				Shop all products
				<ArrowRightIcon class="ml-1.5 h-4 w-4" />
			</Button>
		</div>

		<div v-auto-animate class="space-y-8">
			<section v-for="group in groups" :key="group.key">
				<div class="mb-3 flex items-center justify-between gap-3">
					<div class="flex items-center gap-2">
						<span class="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary">
							<component :is="group.icon" class="h-4 w-4" />
						</span>
						<div>
							<h3 class="font-heading text-lg font-bold">{{ group.title }}</h3>
							<p class="text-xs text-muted-foreground">{{ group.blurb }}</p>
						</div>
					</div>
					<Button variant="ghost" size="sm" class="rounded-full text-primary" @click="emit('view-all', group.tab)">
						View all <ArrowRightIcon class="ml-1 h-3.5 w-3.5" />
					</Button>
				</div>

				<ProductGrid v-if="group.products.length" :products="group.products" />
				<div v-else class="rounded-2xl border border-dashed border-border bg-card/60 px-5 py-8 text-center text-sm text-muted-foreground">
					{{ group.empty }}
				</div>
			</section>
		</div>
	</section>
</template>
