<script setup lang="ts">
import {
	colorwaysFor,
	shoeById,
	type Colorway,
} from "~/lib/shoes";
import { Button } from "@/components/ui/button";

const route = useRoute();
const catalog = useCatalogStore();

const { data: shoe, pending } = await useAsyncData(
	`ecom-${route.params.slug as string}`,
	() => Promise.resolve(shoeById(route.params.slug as string)),
);

useSeoMeta({
	title: () => (shoe.value ? `${shoe.value.name} — ${shoe.value.brand} | MeNow` : "Product — MeNow"),
	ogTitle: () => shoe.value?.name,
	description: () =>
		shoe.value
			? `${shoe.value.name} by ${shoe.value.brand}. ${shoe.value.material}. Rated ${shoe.value.rating}/5 from ${shoe.value.reviewCount.toLocaleString()} reviews.`
			: undefined,
});

watchEffect(() => {
	if (shoe.value) catalog.recordView(shoe.value.id);
});

// shared PDP state
const colorway = ref<Colorway | null>(null);
const size = ref<number | null>(null);
const width = ref("D");
const bundleIds = ref<string[]>([]);

const activeColorway = computed(() => colorway.value ?? (shoe.value ? colorwaysFor(shoe.value)[0] : null));

onMounted(() => catalog.hydrate());
</script>

<template>
	<div class="mx-auto max-w-7xl px-4 pb-24 pt-6 sm:px-6 lg:pb-12">
		<!-- breadcrumb -->
		<ProductBreadcrumbBar v-if="shoe" :shoe="shoe" :colorway-code="activeColorway?.code" />

		<!-- loading skeleton -->
		<div v-if="pending" class="mt-6 grid gap-8 lg:grid-cols-[1fr_1fr_320px]">
			<div class="aspect-square animate-pulse rounded-[1.75rem] bg-muted" />
			<div class="space-y-4">
				<div class="h-8 w-2/3 animate-pulse rounded-lg bg-muted" />
				<div class="h-4 w-1/3 animate-pulse rounded-lg bg-muted" />
				<div class="h-24 animate-pulse rounded-2xl bg-muted" />
				<div class="grid grid-cols-6 gap-2">
					<div v-for="i in 12" :key="i" class="h-11 animate-pulse rounded-xl bg-muted" />
				</div>
			</div>
			<div class="h-64 animate-pulse rounded-2xl bg-muted" />
		</div>

		<template v-else-if="shoe">

			<!-- 3-column PDP -->
			<div id="size-matrix" class="mt-6 grid gap-8 scroll-mt-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_300px]">
				<ProductGallery :shoe="shoe" :colorway="activeColorway!" />

				<div class="space-y-6">
					<ProductBuyBoxInfo
						:shoe="shoe"
						:colorway="activeColorway!"
						:size="size"
						:width="width"
						:bundle-ids="bundleIds"
						@update:colorway="colorway = $event"
						@update:size="size = $event"
						@update:width="width = $event"
						@update:bundle-ids="bundleIds = $event"
					/>
				</div>

				<ProductPurchasePanel
					class="lg:sticky lg:top-24 lg:self-start"
					:shoe="shoe"
					:colorway="activeColorway!"
					:size="size"
				/>
			</div>

			<!-- below the fold -->
			<div class="mt-12 space-y-12">
				<ProductFrequentlyBoughtTogether
					:shoe="shoe"
					:colorway="activeColorway!"
					:size="size"
					:bundle-ids="bundleIds"
					@update:bundle-ids="bundleIds = $event"
				/>
				<ProductSpecsAndFitSection :shoe="shoe" />
				<ProductComparisonTableSection :shoe="shoe" />
				<ProductCustomerReviewsSection :shoe="shoe" />
				<ProductQaSection :shoe="shoe" />
				<ProductRelatedShoesCarousel :shoe="shoe" />
			</div>
		</template>

		<!-- not found -->
		<div v-else class="flex flex-col items-center gap-4 py-24 text-center">
			<p class="font-heading text-2xl font-bold">Shoe not found</p>
			<p class="max-w-sm text-sm text-muted-foreground">
				This product may have sold out or the link is outdated.
			</p>
			<Button class="rounded-full" as-child>
				<NuxtLink to="/products">Browse all footwear</NuxtLink>
			</Button>
		</div>
	</div>
</template>
