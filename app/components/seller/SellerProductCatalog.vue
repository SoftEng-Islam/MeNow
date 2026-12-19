<script setup lang="ts">
import {
	LayoutGridIcon,
	ListIcon,
	SearchXIcon,
	SlidersHorizontalIcon,
	XIcon,
} from "lucide-vue-next";
import { breakpointsTailwind, useBreakpoints } from "@vueuse/core";
import { Button } from "@/components/ui/button";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import {
	Sheet,
	SheetContent,
	SheetHeader,
	SheetTitle,
} from "@/components/ui/sheet";
import {
	categoryLabel,
	stockForSize,
	sizeUnitConversions,
	type Shoe,
	type ShoeCategory,
} from "~/lib/shoes";

const props = withDefaults(defineProps<{
	products: Shoe[];
	search?: string;
	initialDiscounted?: boolean;
}>(), {
	search: "",
	initialDiscounted: false,
});

const emit = defineEmits<{ "clear-search": [] }>();

const category = ref<ShoeCategory | "all">("all");
const selectedSizes = ref<number[]>([]);
const selectedBrands = ref<string[]>([]);
const priceMin = ref<number | null>(null);
const priceMax = ref<number | null>(null);
const minRating = ref(0);
const inStockOnly = ref(false);
const discountedOnly = ref(props.initialDiscounted);
const sort = ref<"featured" | "price-asc" | "price-desc" | "rating" | "newest">("featured");
const view = ref<"grid" | "list">("grid");
const sizeUnit = ref<"eu" | "us">("eu");
const filtersOpen = ref(false);

const breakpoints = useBreakpoints(breakpointsTailwind);
const isDesktop = breakpoints.greaterOrEqual("lg");

watch(isDesktop, (desktop) => {
	if (desktop) filtersOpen.value = false;
});

watch(() => props.initialDiscounted, (value) => {
	discountedOnly.value = value;
});

const categoriesInStore = computed(() =>
	[...new Set(props.products.map(product => product.category))]
		.sort((a, b) => categoryLabel(a).localeCompare(categoryLabel(b))),
);

const brandsInStore = computed(() =>
	[...new Set(props.products.map(product => product.brand))].sort(),
);

const sizesInStore = computed(() =>
	[...new Set(props.products.flatMap(product => product.sizes))].sort((a, b) => a - b),
);

const searchTerm = computed(() => props.search.trim().toLowerCase());

const filteredProducts = computed(() => {
	let list = props.products.filter((product) => {
		if (searchTerm.value) {
			const haystack = [
				product.name,
				product.brand,
				product.material,
				product.fit,
				product.colour,
				categoryLabel(product.category),
			].join(" ").toLowerCase();
			if (!haystack.includes(searchTerm.value)) return false;
		}
		if (category.value !== "all" && product.category !== category.value) return false;
		if (selectedSizes.value.length && !product.sizes.some(size => selectedSizes.value.includes(size))) return false;
		if (selectedBrands.value.length && !selectedBrands.value.includes(product.brand)) return false;
		if (priceMin.value !== null && product.price < priceMin.value) return false;
		if (priceMax.value !== null && product.price > priceMax.value) return false;
		if (minRating.value > 0 && product.rating < minRating.value) return false;
		if (inStockOnly.value && !product.sizes.some(size => stockForSize(product, size).tone !== "out")) return false;
		if (discountedOnly.value && !product.discount && !product.compareAt) return false;
		return true;
	});

	switch (sort.value) {
		case "price-asc":
			list = [...list].sort((a, b) => a.price - b.price);
			break;
		case "price-desc":
			list = [...list].sort((a, b) => b.price - a.price);
			break;
		case "rating":
			list = [...list].sort((a, b) => b.rating - a.rating);
			break;
		case "newest":
			list = [...list].sort((a, b) =>
				Number(b.tags.includes("new")) - Number(a.tags.includes("new")) || b.rating - a.rating,
			);
			break;
		default:
			list = [...list].sort((a, b) =>
				Number(b.tags.includes("bestseller")) - Number(a.tags.includes("bestseller")) || b.rating - a.rating,
			);
	}
	return list;
});

function sizeLabel(size: number) {
	if (sizeUnit.value === "eu" || size < 35) return size;
	return sizeUnitConversions(size, "us");
}

const activeChips = computed(() => {
	const chips: { key: string; label: string; clear: () => void }[] = [];
	if (searchTerm.value) {
		chips.push({
			key: "search",
			label: `“${props.search.trim()}”`,
			clear: () => emit("clear-search"),
		});
	}
	if (category.value !== "all") {
		chips.push({
			key: "category",
			label: categoryLabel(category.value),
			clear: () => (category.value = "all"),
		});
	}
	for (const size of selectedSizes.value) {
		chips.push({
			key: `size-${size}`,
			label: `${sizeUnit.value.toUpperCase()} ${sizeLabel(size)}`,
			clear: () => (selectedSizes.value = selectedSizes.value.filter(value => value !== size)),
		});
	}
	for (const brand of selectedBrands.value) {
		chips.push({
			key: `brand-${brand}`,
			label: brand,
			clear: () => (selectedBrands.value = selectedBrands.value.filter(value => value !== brand)),
		});
	}
	if (priceMin.value !== null || priceMax.value !== null) {
		chips.push({
			key: "price",
			label: `$${priceMin.value ?? 0} – $${priceMax.value ?? "∞"}`,
			clear: () => {
				priceMin.value = null;
				priceMax.value = null;
			},
		});
	}
	if (minRating.value > 0) {
		chips.push({
			key: "rating",
			label: `${minRating.value}+ ★`,
			clear: () => (minRating.value = 0),
		});
	}
	if (inStockOnly.value) {
		chips.push({
			key: "stock",
			label: "In stock only",
			clear: () => (inStockOnly.value = false),
		});
	}
	if (discountedOnly.value) {
		chips.push({
			key: "discount",
			label: "Discounted",
			clear: () => (discountedOnly.value = false),
		});
	}
	return chips;
});

function clearFilters() {
	category.value = "all";
	selectedSizes.value = [];
	selectedBrands.value = [];
	priceMin.value = null;
	priceMax.value = null;
	minRating.value = 0;
	inStockOnly.value = false;
	discountedOnly.value = false;
	emit("clear-search");
}

const filterProps = computed(() => ({
	products: props.products,
	categories: categoriesInStore.value,
	brands: brandsInStore.value,
	sizes: sizesInStore.value,
	category: category.value,
	selectedSizes: selectedSizes.value,
	selectedBrands: selectedBrands.value,
	priceMin: priceMin.value,
	priceMax: priceMax.value,
	minRating: minRating.value,
	inStockOnly: inStockOnly.value,
	discountedOnly: discountedOnly.value,
	sizeUnit: sizeUnit.value,
}));

const filterEvents = {
	"update:category": (value: ShoeCategory | "all") => (category.value = value),
	"update:selectedSizes": (value: number[]) => (selectedSizes.value = value),
	"update:selectedBrands": (value: string[]) => (selectedBrands.value = value),
	"update:priceMin": (value: number | null) => (priceMin.value = value),
	"update:priceMax": (value: number | null) => (priceMax.value = value),
	"update:minRating": (value: number) => (minRating.value = value),
	"update:inStockOnly": (value: boolean) => (inStockOnly.value = value),
	"update:discountedOnly": (value: boolean) => (discountedOnly.value = value),
	"update:sizeUnit": (value: "eu" | "us") => (sizeUnit.value = value),
	clear: clearFilters,
};
</script>

<template>
	<section id="seller-catalog" class="mx-auto max-w-7xl scroll-mt-32 px-4 pt-8 sm:px-6">
		<div class="mb-4 flex flex-wrap items-end justify-between gap-3">
			<div>
				<p class="text-xs font-semibold uppercase tracking-widest text-primary">Store catalog</p>
				<h2 class="mt-1 font-heading text-2xl font-bold tracking-tight">All products</h2>
				<p class="mt-1 text-xs text-muted-foreground">
					{{ filteredProducts.length }} of {{ products.length }} styles
				</p>
			</div>

			<div class="flex flex-wrap items-center gap-2">
				<Button variant="outline" class="rounded-full lg:hidden" @click="filtersOpen = true">
					<SlidersHorizontalIcon class="h-4 w-4" />
					Filters
					<span v-if="activeChips.length" class="rounded-full bg-primary px-1.5 py-0.5 text-[10px] font-bold text-primary-foreground">
						{{ activeChips.length }}
					</span>
				</Button>

				<Select v-model="sort">
					<SelectTrigger class="h-9 w-40 rounded-full text-xs">
						<SelectValue placeholder="Featured" />
					</SelectTrigger>
					<SelectContent>
						<SelectItem value="featured">Featured</SelectItem>
						<SelectItem value="price-asc">Price: Low to High</SelectItem>
						<SelectItem value="price-desc">Price: High to Low</SelectItem>
						<SelectItem value="rating">Best Rated</SelectItem>
						<SelectItem value="newest">Newest</SelectItem>
					</SelectContent>
				</Select>

				<div class="flex rounded-full border border-border bg-card p-0.5">
					<Button
						variant="ghost"
						size="icon"
						class="h-8 w-8 rounded-full"
						:class="view === 'grid' ? 'bg-primary text-primary-foreground hover:bg-primary/90' : ''"
						aria-label="Grid view"
						@click="view = 'grid'"
					>
						<LayoutGridIcon class="h-4 w-4" />
					</Button>
					<Button
						variant="ghost"
						size="icon"
						class="h-8 w-8 rounded-full"
						:class="view === 'list' ? 'bg-primary text-primary-foreground hover:bg-primary/90' : ''"
						aria-label="List view"
						@click="view = 'list'"
					>
						<ListIcon class="h-4 w-4" />
					</Button>
				</div>
			</div>
		</div>

		<div class="grid gap-6 lg:grid-cols-[240px_minmax(0,1fr)]">
			<aside class="hidden lg:block">
				<div class="sticky top-32 max-h-[calc(100vh-9rem)] overflow-y-auto rounded-2xl border border-border bg-card p-5">
					<SellerCatalogFilters v-bind="filterProps" v-on="filterEvents" />
				</div>
			</aside>

			<div class="min-w-0">
				<div v-if="activeChips.length" v-auto-animate class="mb-4 flex flex-wrap gap-2">
					<button
						v-for="chip in activeChips"
						:key="chip.key"
						type="button"
						class="inline-flex items-center gap-1 rounded-full border border-primary/30 bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary transition-colors hover:bg-primary/15"
						@click="chip.clear"
					>
						{{ chip.label }}
						<XIcon class="h-3 w-3" />
					</button>
					<button
						type="button"
						class="rounded-full px-2 py-1.5 text-xs font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
						@click="clearFilters"
					>
						Clear all
					</button>
				</div>

				<ProductGrid v-if="view === 'grid'" :products="filteredProducts" />
				<div v-else v-auto-animate class="space-y-3">
					<SellerProductListItem
						v-for="product in filteredProducts"
						:key="product.id"
						:product="product"
					/>
					<div v-if="filteredProducts.length === 0" class="rounded-2xl border border-dashed border-border bg-card/60 px-6 py-14 text-center">
						<SearchXIcon class="mx-auto h-8 w-8 text-muted-foreground" />
						<p class="mt-3 font-semibold">No products match these filters</p>
						<p class="mt-1 text-sm text-muted-foreground">Try removing a filter or widening the price range.</p>
					</div>
				</div>
			</div>
		</div>

		<Sheet v-model:open="filtersOpen">
			<SheetContent side="left" class="w-[88%] overflow-y-auto sm:max-w-sm">
				<SheetHeader>
					<SheetTitle>Filter products</SheetTitle>
				</SheetHeader>
				<div class="mt-4">
					<SellerCatalogFilters v-bind="filterProps" v-on="filterEvents" />
				</div>
			</SheetContent>
		</Sheet>
	</section>
</template>
