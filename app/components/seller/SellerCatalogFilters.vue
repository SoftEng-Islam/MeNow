<script setup lang="ts">
import { BadgePercentIcon, CheckIcon, SlidersHorizontalIcon, StarIcon } from "lucide-vue-next";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
	categoryLabel,
	sizeUnitConversions,
	type Shoe,
	type ShoeCategory,
} from "~/lib/shoes";

const props = defineProps<{
	products: Shoe[];
	categories: ShoeCategory[];
	brands: string[];
	sizes: number[];
	category: ShoeCategory | "all";
	selectedSizes: number[];
	selectedBrands: string[];
	priceMin: number | null;
	priceMax: number | null;
	minRating: number;
	inStockOnly: boolean;
	discountedOnly: boolean;
	sizeUnit: "eu" | "us";
}>();

const emit = defineEmits<{
	"update:category": [value: ShoeCategory | "all"];
	"update:selectedSizes": [value: number[]];
	"update:selectedBrands": [value: string[]];
	"update:priceMin": [value: number | null];
	"update:priceMax": [value: number | null];
	"update:minRating": [value: number];
	"update:inStockOnly": [value: boolean];
	"update:discountedOnly": [value: boolean];
	"update:sizeUnit": [value: "eu" | "us"];
	clear: [];
}>();

const pricePresets = [
	{ label: "Any", min: null, max: null },
	{ label: "Under $100", min: null, max: 100 },
	{ label: "$100–$150", min: 100, max: 150 },
	{ label: "Over $150", min: 150, max: null },
] as const;

const hasActiveFilters = computed(() =>
	props.category !== "all"
	|| props.selectedSizes.length > 0
	|| props.selectedBrands.length > 0
	|| props.priceMin !== null
	|| props.priceMax !== null
	|| props.minRating > 0
	|| props.inStockOnly
	|| props.discountedOnly,
);

function categoryCount(category: ShoeCategory) {
	return props.products.filter(product => product.category === category).length;
}

function brandCount(brand: string) {
	return props.products.filter(product => product.brand === brand).length;
}

function toggleSize(size: number) {
	const next = new Set(props.selectedSizes);
	if (next.has(size)) next.delete(size);
	else next.add(size);
	emit("update:selectedSizes", [...next].sort((a, b) => a - b));
}

function toggleBrand(brand: string) {
	const next = new Set(props.selectedBrands);
	if (next.has(brand)) next.delete(brand);
	else next.add(brand);
	emit("update:selectedBrands", [...next]);
}

function setPrice(min: number | null, max: number | null) {
	emit("update:priceMin", min);
	emit("update:priceMax", max);
}

function sizeLabel(size: number) {
	if (props.sizeUnit === "eu" || size < 35) return size;
	return sizeUnitConversions(size, "us");
}
</script>

<template>
	<div class="space-y-6">
		<div class="flex items-center justify-between gap-2">
			<h2 class="flex items-center gap-1.5 text-sm font-bold">
				<SlidersHorizontalIcon class="h-4 w-4" /> Filters
			</h2>
			<Button
				v-if="hasActiveFilters"
				variant="ghost"
				size="sm"
				class="h-7 rounded-full px-2 text-xs text-primary"
				@click="emit('clear')"
			>
				Clear all
			</Button>
		</div>

		<section>
			<h3 class="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Category</h3>
			<div v-auto-animate class="space-y-1">
				<button
					type="button"
					class="flex w-full items-center justify-between rounded-lg px-2 py-1.5 text-sm transition-colors"
					:class="category === 'all' ? 'bg-primary/12 font-medium text-primary' : 'text-muted-foreground hover:bg-accent hover:text-foreground'"
					@click="emit('update:category', 'all')"
				>
					All categories
					<span class="text-xs text-muted-foreground/70">{{ products.length }}</span>
				</button>
				<button
					v-for="categoryOption in categories"
					:key="categoryOption"
					type="button"
					class="flex w-full items-center justify-between rounded-lg px-2 py-1.5 text-sm transition-colors"
					:class="category === categoryOption ? 'bg-primary/12 font-medium text-primary' : 'text-muted-foreground hover:bg-accent hover:text-foreground'"
					@click="emit('update:category', category === categoryOption ? 'all' : categoryOption)"
				>
					{{ categoryLabel(categoryOption) }}
					<span class="text-xs text-muted-foreground/70">{{ categoryCount(categoryOption) }}</span>
				</button>
			</div>
		</section>

		<section>
			<div class="mb-2 flex items-center justify-between">
				<h3 class="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Size</h3>
				<div class="flex rounded-full border border-border p-0.5">
					<button
						v-for="unit in (['eu', 'us'] as const)"
						:key="unit"
						type="button"
						class="rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase transition-colors"
						:class="sizeUnit === unit ? 'bg-primary text-primary-foreground' : 'text-muted-foreground'"
						@click="emit('update:sizeUnit', unit)"
					>
						{{ unit }}
					</button>
				</div>
			</div>
			<div v-auto-animate class="grid grid-cols-4 gap-1.5">
				<button
					v-for="size in sizes"
					:key="size"
					type="button"
					class="rounded-lg border px-2 py-1.5 text-xs font-medium transition-colors"
					:class="selectedSizes.includes(size) ? 'border-primary bg-primary/12 text-primary' : 'border-border text-muted-foreground hover:border-primary/50'"
					@click="toggleSize(size)"
				>
					{{ sizeLabel(size) }}
				</button>
			</div>
			<p class="mt-1.5 text-[11px] text-muted-foreground">
				{{ sizeUnit === "eu" ? "EU sizes shown" : "US sizes shown where available" }}
			</p>
		</section>

		<section>
			<h3 class="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Price</h3>
			<div class="flex items-center gap-2">
				<Input
					:model-value="priceMin ?? undefined"
					type="number"
					min="0"
					placeholder="Min"
					class="h-9 rounded-lg text-sm"
					@update:model-value="emit('update:priceMin', $event === '' ? null : Number($event))"
				/>
				<span class="text-muted-foreground">–</span>
				<Input
					:model-value="priceMax ?? undefined"
					type="number"
					min="0"
					placeholder="Max"
					class="h-9 rounded-lg text-sm"
					@update:model-value="emit('update:priceMax', $event === '' ? null : Number($event))"
				/>
			</div>
			<div class="mt-2 flex flex-wrap gap-1.5">
				<button
					v-for="preset in pricePresets"
					:key="preset.label"
					type="button"
					class="rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors"
					:class="priceMin === preset.min && priceMax === preset.max ? 'border-primary bg-primary/12 text-primary' : 'border-border text-muted-foreground hover:border-primary/50'"
					@click="setPrice(preset.min, preset.max)"
				>
					{{ preset.label }}
				</button>
			</div>
		</section>

		<section>
			<h3 class="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Brand</h3>
			<div v-auto-animate class="space-y-1">
				<label
					v-for="brand in brands"
					:key="brand"
					class="flex cursor-pointer items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm transition-colors hover:bg-accent"
					:class="selectedBrands.includes(brand) ? 'font-medium text-primary' : 'text-muted-foreground'"
				>
					<input
						type="checkbox"
						class="h-4 w-4 accent-primary"
						:checked="selectedBrands.includes(brand)"
						@change="toggleBrand(brand)"
					>
					<span class="flex-1">{{ brand }}</span>
					<span class="text-xs text-muted-foreground/70">{{ brandCount(brand) }}</span>
				</label>
			</div>
		</section>

		<section>
			<h3 class="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Rating</h3>
			<div class="flex flex-wrap gap-1.5">
				<button
					v-for="rating in [0, 4, 4.5]"
					:key="rating"
					type="button"
					class="flex items-center gap-1 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors"
					:class="minRating === rating ? 'border-primary bg-primary/12 text-primary' : 'border-border text-muted-foreground hover:border-primary/50'"
					@click="emit('update:minRating', rating)"
				>
					<StarIcon v-if="rating > 0" class="h-3 w-3 fill-warning text-warning" />
					{{ rating === 0 ? "Any" : `${rating}+` }}
				</button>
			</div>
		</section>

		<section>
			<h3 class="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Availability</h3>
			<div class="space-y-1">
				<label class="flex cursor-pointer items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm transition-colors hover:bg-accent" :class="inStockOnly ? 'font-medium text-primary' : 'text-muted-foreground'">
					<input
						type="checkbox"
						class="h-4 w-4 accent-primary"
						:checked="inStockOnly"
						@change="emit('update:inStockOnly', !inStockOnly)"
					>
					In stock only
					<CheckIcon v-if="inStockOnly" class="ml-auto h-3.5 w-3.5" />
				</label>
				<label class="flex cursor-pointer items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm transition-colors hover:bg-accent" :class="discountedOnly ? 'font-medium text-primary' : 'text-muted-foreground'">
					<input
						type="checkbox"
						class="h-4 w-4 accent-primary"
						:checked="discountedOnly"
						@change="emit('update:discountedOnly', !discountedOnly)"
					>
					Discounted
					<BadgePercentIcon v-if="discountedOnly" class="ml-auto h-3.5 w-3.5" />
				</label>
			</div>
		</section>
	</div>
</template>
