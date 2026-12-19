<script setup lang="ts">
import {
	BadgePercentIcon,
	BanknoteIcon,
	LayoutGridIcon,
	SearchXIcon,
	SlidersHorizontalIcon,
	SparklesIcon,
	UserIcon,
	UsersIcon,
	XIcon,
} from "lucide-vue-next";
import { categories, categoryLabel, shoes, type ShoeCategory, type ShoeGender } from "~/lib/shoes";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";

useSeoMeta({ title: "Search — MeNow" });

const route = useRoute();
const q = computed(() => (route.query.q as string) ?? "");

// ---- filter state ----
const category = ref<ShoeCategory | "all">("all");
const gender = ref<ShoeGender | "all">("all");
const brands = ref<Set<string>>(new Set());
const sellers = ref<Set<string>>(new Set());
const colours = ref<Set<string>>(new Set());
const fulfillment = ref<Set<"express" | "standard">>(new Set());
const arrivesBy = ref<"any" | "tomorrow" | "week">("any");
const priceMin = ref<number | null>(null);
const priceMax = ref<number | null>(null);
const dealsOnly = ref(false);
const minRating = ref(0);
const newOnly = ref(false);
const condition = ref<"any" | "new" | "refurbished">("any");
const sort = ref<"relevance" | "price-asc" | "price-desc" | "rating">("relevance");
const filtersOpen = ref(false);

watchEffect(() => {
	const scope = route.query.scope as string | undefined;
	if (scope === "men" || scope === "women") gender.value = scope;
});

// derived option lists
const brandOptions = computed(() => [...new Set(shoes.map(s => s.brand))].sort());
const sellerOptions = computed(() => [...new Set(shoes.map(s => s.seller).filter(Boolean) as string[])].sort());
const colourOptions = computed(() => [...new Set(shoes.map(s => s.colour).filter(Boolean) as string[])].sort());

const COLOUR_SWATCHES: Record<string, string> = {
	"Blush Pink": "#e8a0b4",
	White: "#f4f1ea",
	Orange: "#e07b39",
	Brown: "#8a6a45",
	Olive: "#7a7a4f",
	Mustard: "#d9a441",
	Emerald: "#2e7d5b",
	Yellow: "#e3c94f",
	Black: "#2b2b2b",
	Red: "#c0392b",
	Tan: "#c8a878",
	Multicolor: "conic-gradient(#e8a0b4, #e07b39, #7a7a4f, #e3c94f, #2e7d5b, #e8a0b4)",
};

const toggle = <T,>(set: Ref<Set<T>>, value: T) => {
	const next = new Set(set.value);
	if (next.has(value)) next.delete(value);
	else next.add(value);
	set.value = next;
};

const results = computed(() => {
	const term = q.value.trim().toLowerCase();
	let list = shoes.filter((s) => {
		if (term) {
			const hay = [s.name, s.brand, s.material, categoryLabel(s.category), s.fit, s.gender, s.colour, s.seller]
				.join(" ")
				.toLowerCase();
			if (!hay.includes(term)) return false;
		}
		if (category.value !== "all" && s.category !== category.value) return false;
		if (gender.value !== "all" && s.gender !== gender.value && s.gender !== "unisex") return false;
		if (brands.value.size && !brands.value.has(s.brand)) return false;
		if (sellers.value.size && !(s.seller && sellers.value.has(s.seller))) return false;
		if (colours.value.size && !(s.colour && colours.value.has(s.colour))) return false;
		if (fulfillment.value.size && !(s.shipsIn && fulfillment.value.has(s.shipsIn))) return false;
		if (arrivesBy.value === "tomorrow" && s.shipsIn !== "express") return false;
		if (priceMin.value !== null && s.price < priceMin.value) return false;
		if (priceMax.value !== null && s.price > priceMax.value) return false;
		if (dealsOnly.value && !s.compareAt && !s.discount) return false;
		if (minRating.value > 0 && s.rating < minRating.value) return false;
		if (newOnly.value && !s.tags.includes("new")) return false;
		if (condition.value !== "any" && (s.condition ?? "new") !== condition.value) return false;
		return true;
	});

	switch (sort.value) {
		case "price-asc": list = [...list].sort((a, b) => a.price - b.price); break;
		case "price-desc": list = [...list].sort((a, b) => b.price - a.price); break;
		case "rating": list = [...list].sort((a, b) => b.rating - a.rating); break;
	}
	return list;
});

const activeFilterCount = computed(() =>
	(category.value !== "all" ? 1 : 0)
	+ (gender.value !== "all" ? 1 : 0)
	+ brands.value.size + sellers.value.size + colours.value.size
	+ fulfillment.value.size + (arrivesBy.value !== "any" ? 1 : 0)
	+ (priceMin.value !== null || priceMax.value !== null ? 1 : 0)
	+ (dealsOnly.value ? 1 : 0) + (minRating.value > 0 ? 1 : 0)
	+ (newOnly.value ? 1 : 0) + (condition.value !== "any" ? 1 : 0),
);

function clearFilters() {
	category.value = "all";
	gender.value = "all";
	brands.value = new Set();
	sellers.value = new Set();
	colours.value = new Set();
	fulfillment.value = new Set();
	arrivesBy.value = "any";
	priceMin.value = null;
	priceMax.value = null;
	dealsOnly.value = false;
	minRating.value = 0;
	newOnly.value = false;
	condition.value = "any";
	sort.value = "relevance";
}

// quick-filter chip bar (Noon-style shortcut tags)
const quickFilters = computed(() => {
	const chips: {
		key: string;
		label: string;
		icon?: unknown;
		letter?: string;
		active: boolean;
		toggle: () => void;
	}[] = [
		{ key: "all", label: "All", icon: LayoutGridIcon, active: activeFilterCount.value === 0, toggle: clearFilters },
		{ key: "deals", label: "Deals", icon: BadgePercentIcon, active: dealsOnly.value, toggle: () => (dealsOnly.value = !dealsOnly.value) },
		{ key: "new", label: "New arrivals", icon: SparklesIcon, active: newOnly.value, toggle: () => (newOnly.value = !newOnly.value) },
		{ key: "men", label: "Men", icon: UserIcon, active: gender.value === "men", toggle: () => (gender.value = gender.value === "men" ? "all" : "men") },
		{ key: "women", label: "Women", icon: UsersIcon, active: gender.value === "women", toggle: () => (gender.value = gender.value === "women" ? "all" : "women") },
		{ key: "kids", label: "Kids", icon: SparklesIcon, active: category.value === "kids", toggle: () => (category.value = category.value === "kids" ? "all" : "kids") },
		{ key: "under100", label: "Under $100", icon: BanknoteIcon, active: priceMax.value === 100 && priceMin.value === null, toggle: () => { if (priceMax.value === 100 && priceMin.value === null) { priceMin.value = null; priceMax.value = null; } else { priceMin.value = null; priceMax.value = 100; } } },
	];
	for (const b of brandOptions.value) {
		chips.push({
			key: `brand-${b}`,
			label: b,
			letter: b.charAt(0),
			active: brands.value.has(b),
			toggle: () => toggle(brands, b),
		});
	}
	return chips;
});

// active filter chips
const chips = computed(() => {
	const out: { key: string; label: string; clear: () => void }[] = [];
	if (category.value !== "all") out.push({ key: "cat", label: categoryLabel(category.value as ShoeCategory), clear: () => (category.value = "all") });
	if (gender.value !== "all") out.push({ key: "gender", label: gender.value, clear: () => (gender.value = "all") });
	for (const b of brands.value) out.push({ key: `b-${b}`, label: b, clear: () => toggle(brands, b) });
	for (const s of sellers.value) out.push({ key: `s-${s}`, label: s, clear: () => toggle(sellers, s) });
	for (const c of colours.value) out.push({ key: `c-${c}`, label: c, clear: () => toggle(colours, c) });
	for (const f of fulfillment.value) out.push({ key: `f-${f}`, label: f === "express" ? "Express" : "Standard", clear: () => toggle(fulfillment, f) });
	if (arrivesBy.value !== "any") out.push({ key: "arr", label: arrivesBy.value === "tomorrow" ? "Arrives tomorrow" : "Arrives this week", clear: () => (arrivesBy.value = "any") });
	if (priceMin.value !== null || priceMax.value !== null)
		out.push({ key: "price", label: `$${priceMin.value ?? 0} – $${priceMax.value ?? "∞"}`, clear: () => { priceMin.value = null; priceMax.value = null; } });
	if (dealsOnly.value) out.push({ key: "deal", label: "Price drop", clear: () => (dealsOnly.value = false) });
	if (minRating.value > 0) out.push({ key: "rate", label: `${minRating.value}+ ★`, clear: () => (minRating.value = 0) });
	if (newOnly.value) out.push({ key: "new", label: "New arrivals", clear: () => (newOnly.value = false) });
	if (condition.value !== "any") out.push({ key: "cond", label: condition.value === "new" ? "New" : "Refurbished", clear: () => (condition.value = "any") });
	return out;
});
</script>

<template>
	<div class="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:py-12">
		<!-- header -->
		<div>
			<h1 class="font-heading text-2xl font-bold sm:text-3xl">
				<template v-if="q">Results for “{{ q }}”</template>
				<template v-else>Search footwear</template>
			</h1>
			<p class="mt-1 text-sm text-muted-foreground">
				{{ results.length }} {{ results.length === 1 ? "product" : "products" }} found
			</p>
		</div>

		<div class="mt-6 grid gap-8 lg:grid-cols-[260px_minmax(0,1fr)]">
			<!-- filters sidebar (desktop) -->
			<aside class="hidden lg:block">
				<div class="sticky top-24 max-h-[calc(100vh-8rem)] space-y-6 overflow-y-auto rounded-2xl border border-border bg-card p-5">
					<div class="flex items-center justify-between">
						<h2 class="flex items-center gap-1.5 text-sm font-bold">
							<SlidersHorizontalIcon class="h-4 w-4" /> Filters
						</h2>
						<Button
							v-if="activeFilterCount"
							variant="ghost"
							size="sm"
							class="h-7 rounded-full px-2 text-xs text-primary"
							@click="clearFilters"
						>
							Clear all
						</Button>
					</div>

					<!-- arrives by -->
					<section>
						<h3 class="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Arrives by</h3>
						<div class="space-y-1">
							<button
								v-for="opt in ([['any', 'Any time'], ['tomorrow', 'Tomorrow'], ['week', 'This week']] as const)"
								:key="opt[0]"
								type="button"
								class="flex w-full items-center justify-between rounded-lg px-2 py-1.5 text-sm transition-colors"
								:class="arrivesBy === opt[0] ? 'bg-primary/12 font-medium text-primary' : 'text-muted-foreground hover:bg-accent hover:text-foreground'"
								@click="arrivesBy = opt[0]"
							>
								{{ opt[1] }}
							</button>
						</div>
					</section>

					<!-- fulfillment -->
					<section>
						<h3 class="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Fulfillment</h3>
						<label
							v-for="f in (['express', 'standard'] as const)"
							:key="f"
							class="flex cursor-pointer items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm transition-colors hover:bg-accent"
							:class="fulfillment.has(f) ? 'font-medium text-primary' : 'text-muted-foreground'"
						>
							<input
								type="checkbox"
								class="h-4 w-4 accent-primary"
								:checked="fulfillment.has(f)"
								@change="toggle(fulfillment, f)"
							>
							{{ f === "express" ? "Express" : "Standard" }} delivery
						</label>
					</section>

					<!-- category -->
					<section>
						<h3 class="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Category</h3>
						<div class="space-y-1">
							<button
								type="button"
								class="flex w-full items-center justify-between rounded-lg px-2 py-1.5 text-sm transition-colors"
								:class="category === 'all' ? 'bg-primary/12 font-medium text-primary' : 'text-muted-foreground hover:bg-accent hover:text-foreground'"
								@click="category = 'all'"
							>
								All categories
							</button>
							<button
								v-for="c in categories"
								:key="c.slug"
								type="button"
								class="flex w-full items-center justify-between rounded-lg px-2 py-1.5 text-sm transition-colors"
								:class="category === c.slug ? 'bg-primary/12 font-medium text-primary' : 'text-muted-foreground hover:bg-accent hover:text-foreground'"
								@click="category = category === c.slug ? 'all' : c.slug"
							>
								{{ c.label }}
							</button>
						</div>
					</section>

					<!-- brand -->
					<section>
						<h3 class="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Brand</h3>
						<div class="space-y-1">
							<label
								v-for="b in brandOptions"
								:key="b"
								class="flex cursor-pointer items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm transition-colors hover:bg-accent"
								:class="brands.has(b) ? 'font-medium text-primary' : 'text-muted-foreground'"
							>
								<input
									type="checkbox"
									class="h-4 w-4 accent-primary"
									:checked="brands.has(b)"
									@change="toggle(brands, b)"
								>
								<span class="flex-1">{{ b }}</span>
								<span class="text-xs text-muted-foreground/70">{{ shoes.filter(s => s.brand === b).length }}</span>
							</label>
						</div>
					</section>

					<!-- price -->
					<section>
						<h3 class="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Price</h3>
						<div class="flex items-center gap-2">
							<Input
								v-model.number="priceMin"
								type="number"
								min="0"
								placeholder="Min"
								class="h-9 rounded-lg text-sm"
							/>
							<span class="text-muted-foreground">–</span>
							<Input
								v-model.number="priceMax"
								type="number"
								min="0"
								placeholder="Max"
								class="h-9 rounded-lg text-sm"
							/>
						</div>
						<div class="mt-2 flex flex-wrap gap-1.5">
							<button
								v-for="p in ([['Any', null, null], ['Under $100', null, 100], ['$100–$150', 100, 150], ['Over $150', 150, null]] as const)"
								:key="p[0]"
								type="button"
								class="rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors"
								:class="priceMin === p[1] && priceMax === p[2] ? 'border-primary bg-primary/12 text-primary' : 'border-border text-muted-foreground hover:border-primary/50'"
								@click="priceMin = p[1]; priceMax = p[2]"
							>
								{{ p[0] }}
							</button>
						</div>
					</section>

					<!-- deals -->
					<section>
						<h3 class="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Deals</h3>
						<label class="flex cursor-pointer items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm transition-colors hover:bg-accent" :class="dealsOnly ? 'font-medium text-primary' : 'text-muted-foreground'">
							<input v-model="dealsOnly" type="checkbox" class="h-4 w-4 accent-primary">
							Price drop
							<span class="ml-auto rounded-full bg-destructive/12 px-2 py-0.5 text-[10px] font-bold text-destructive">SALE</span>
						</label>
					</section>

					<!-- product rating -->
					<section>
						<h3 class="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Product Rating</h3>
						<div class="flex flex-wrap gap-1.5">
							<button
								v-for="r in [0, 4, 4.5]"
								:key="r"
								type="button"
								class="rounded-full border px-3 py-1.5 text-xs font-medium transition-colors"
								:class="minRating === r ? 'border-primary bg-primary/12 text-primary' : 'border-border text-muted-foreground hover:border-primary/50'"
								@click="minRating = r"
							>
								{{ r === 0 ? "Any" : `${r}+ ★` }}
							</button>
						</div>
					</section>

					<!-- new arrivals -->
					<section>
						<label class="flex cursor-pointer items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm transition-colors hover:bg-accent" :class="newOnly ? 'font-medium text-primary' : 'text-muted-foreground'">
							<input v-model="newOnly" type="checkbox" class="h-4 w-4 accent-primary">
							New arrivals
						</label>
					</section>

					<!-- item condition -->
					<section>
						<h3 class="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Item Condition</h3>
						<div class="space-y-1">
							<button
								v-for="c in ([['any', 'Any condition'], ['new', 'New'], ['refurbished', 'Refurbished']] as const)"
								:key="c[0]"
								type="button"
								class="flex w-full items-center justify-between rounded-lg px-2 py-1.5 text-sm transition-colors"
								:class="condition === c[0] ? 'bg-primary/12 font-medium text-primary' : 'text-muted-foreground hover:bg-accent hover:text-foreground'"
								@click="condition = c[0]"
							>
								{{ c[1] }}
								<span class="text-xs text-muted-foreground/70">{{ c[0] === 'any' ? shoes.length : shoes.filter(s => (s.condition ?? 'new') === c[0]).length }}</span>
							</button>
						</div>
					</section>

					<!-- colour -->
					<section>
						<h3 class="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Colour</h3>
						<div class="flex flex-wrap gap-2">
							<button
								v-for="c in colourOptions"
								:key="c"
								type="button"
								class="flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium transition-colors"
								:class="colours.has(c) ? 'border-primary bg-primary/12 text-primary' : 'border-border text-muted-foreground hover:border-primary/50'"
								:title="c"
								@click="toggle(colours, c)"
							>
								<span
									class="size-3.5 rounded-full ring-1 ring-border"
									:style="{ background: COLOUR_SWATCHES[c] ?? 'var(--muted)' }"
								></span>
								{{ c }}
							</button>
						</div>
					</section>

					<!-- seller -->
					<section>
						<h3 class="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Seller</h3>
						<div class="space-y-1">
							<label
								v-for="s in sellerOptions"
								:key="s"
								class="flex cursor-pointer items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm transition-colors hover:bg-accent"
								:class="sellers.has(s) ? 'font-medium text-primary' : 'text-muted-foreground'"
							>
								<input
									type="checkbox"
									class="h-4 w-4 accent-primary"
									:checked="sellers.has(s)"
									@change="toggle(sellers, s)"
								>
								<span class="flex-1 truncate">{{ s }}</span>
							</label>
						</div>
					</section>

					<!-- gender -->
					<section>
						<h3 class="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Gender</h3>
						<div class="flex flex-wrap gap-1.5">
							<button
								v-for="g in (['all', 'men', 'women', 'unisex'] as const)"
								:key="g"
								type="button"
								class="rounded-full border px-3 py-1.5 text-xs font-medium capitalize transition-colors"
								:class="gender === g ? 'border-primary bg-primary/12 text-primary' : 'border-border text-muted-foreground hover:border-primary/50'"
								@click="gender = g"
							>
								{{ g }}
							</button>
						</div>
					</section>
				</div>
			</aside>

			<!-- results column -->
			<div class="min-w-0">
				<!-- toolbar -->
				<div class="mb-4 flex items-center gap-2">
					<Button
						variant="outline"
						size="sm"
						class="rounded-full lg:hidden"
						@click="filtersOpen = !filtersOpen"
					>
						<SlidersHorizontalIcon class="mr-1.5 h-4 w-4" />
						Filters
						<span v-if="activeFilterCount" class="ml-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] text-primary-foreground">
							{{ activeFilterCount }}
						</span>
					</Button>
					<div class="ml-auto flex items-center gap-2">
						<span class="hidden text-xs text-muted-foreground sm:inline">Sort by</span>
						<Select v-model="sort">
							<SelectTrigger class="h-9 w-40 rounded-full text-xs">
								<SelectValue placeholder="Relevance" />
							</SelectTrigger>
							<SelectContent>
								<SelectItem value="relevance">Relevance</SelectItem>
								<SelectItem value="price-asc">Price: Low to High</SelectItem>
								<SelectItem value="price-desc">Price: High to Low</SelectItem>
								<SelectItem value="rating">Top Rated</SelectItem>
							</SelectContent>
						</Select>
					</div>
				</div>

				<!-- quick filter chips -->
				<div class="mb-4 -mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
					<button
						v-for="chip in quickFilters"
						:key="chip.key"
						type="button"
						class="flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors"
						:class="chip.active ? 'border-primary bg-primary/12 text-primary' : 'border-border bg-card text-muted-foreground hover:border-primary/50 hover:text-foreground'"
						@click="chip.toggle"
					>
						<component :is="chip.icon" v-if="chip.icon" class="h-3.5 w-3.5" />
						<span
							v-else-if="chip.letter"
							class="flex h-4 w-4 items-center justify-center rounded-full text-[9px] font-bold"
							:class="chip.active ? 'bg-primary text-primary-foreground' : 'bg-secondary text-muted-foreground'"
						>
							{{ chip.letter }}
						</span>
						{{ chip.label }}
					</button>
				</div>

				<!-- mobile filter panel -->
				<div
					v-if="filtersOpen"
					class="mb-6 space-y-5 rounded-2xl border border-border bg-card p-5 lg:hidden"
				>
					<div class="grid gap-5 sm:grid-cols-2">
						<div>
							<h3 class="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Category</h3>
							<div class="flex flex-wrap gap-1.5">
								<button
									v-for="c in [{ slug: 'all', label: 'All' }, ...categories]"
									:key="c.slug"
									type="button"
									class="rounded-full border px-3 py-1.5 text-xs font-medium transition-colors"
									:class="category === c.slug ? 'border-primary bg-primary/12 text-primary' : 'border-border text-muted-foreground'"
									@click="category = c.slug as ShoeCategory | 'all'"
								>
									{{ c.label }}
								</button>
							</div>
						</div>
						<div>
							<h3 class="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Brand</h3>
							<div class="flex flex-wrap gap-1.5">
								<button
									v-for="b in brandOptions"
									:key="b"
									type="button"
									class="rounded-full border px-3 py-1.5 text-xs font-medium transition-colors"
									:class="brands.has(b) ? 'border-primary bg-primary/12 text-primary' : 'border-border text-muted-foreground'"
									@click="toggle(brands, b)"
								>
									{{ b }}
								</button>
							</div>
						</div>
						<div>
							<h3 class="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Colour</h3>
							<div class="flex flex-wrap gap-1.5">
								<button
									v-for="c in colourOptions"
									:key="c"
									type="button"
									class="flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-xs font-medium transition-colors"
									:class="colours.has(c) ? 'border-primary bg-primary/12 text-primary' : 'border-border text-muted-foreground'"
									@click="toggle(colours, c)"
								>
									<span class="size-3 rounded-full ring-1 ring-border" :style="{ background: COLOUR_SWATCHES[c] ?? 'var(--muted)' }"></span>
									{{ c }}
								</button>
							</div>
						</div>
						<div>
							<h3 class="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Price</h3>
							<div class="flex flex-wrap gap-1.5">
								<button
									v-for="p in ([['Any', null, null], ['Under $100', null, 100], ['$100–$150', 100, 150], ['Over $150', 150, null]] as const)"
									:key="p[0]"
									type="button"
									class="rounded-full border px-3 py-1.5 text-xs font-medium transition-colors"
									:class="priceMin === p[1] && priceMax === p[2] ? 'border-primary bg-primary/12 text-primary' : 'border-border text-muted-foreground'"
									@click="priceMin = p[1]; priceMax = p[2]"
								>
									{{ p[0] }}
								</button>
							</div>
						</div>
						<div>
							<h3 class="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">More</h3>
							<div class="flex flex-wrap gap-1.5">
								<button
									type="button"
									class="rounded-full border px-3 py-1.5 text-xs font-medium transition-colors"
									:class="dealsOnly ? 'border-primary bg-primary/12 text-primary' : 'border-border text-muted-foreground'"
									@click="dealsOnly = !dealsOnly"
								>
									Price drop
								</button>
								<button
									type="button"
									class="rounded-full border px-3 py-1.5 text-xs font-medium transition-colors"
									:class="newOnly ? 'border-primary bg-primary/12 text-primary' : 'border-border text-muted-foreground'"
									@click="newOnly = !newOnly"
								>
									New arrivals
								</button>
								<button
									v-for="c in ([['new', 'New'], ['refurbished', 'Refurbished']] as const)"
									:key="c[0]"
									type="button"
									class="rounded-full border px-3 py-1.5 text-xs font-medium transition-colors"
									:class="condition === c[0] ? 'border-primary bg-primary/12 text-primary' : 'border-border text-muted-foreground'"
									@click="condition = condition === c[0] ? 'any' : c[0]"
								>
									{{ c[1] }}
								</button>
							</div>
						</div>
						<div>
							<h3 class="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Fulfillment</h3>
							<div class="flex flex-wrap gap-1.5">
								<button
									v-for="f in (['express', 'standard'] as const)"
									:key="f"
									type="button"
									class="rounded-full border px-3 py-1.5 text-xs font-medium capitalize transition-colors"
									:class="fulfillment.has(f) ? 'border-primary bg-primary/12 text-primary' : 'border-border text-muted-foreground'"
									@click="toggle(fulfillment, f)"
								>
									{{ f }}
								</button>
							</div>
						</div>
					</div>
					<Button v-if="activeFilterCount" variant="ghost" size="sm" class="rounded-full text-primary" @click="clearFilters">
						Clear all filters
					</Button>
				</div>

				<!-- active filter chips -->
				<div v-if="chips.length" class="mb-4 flex flex-wrap items-center gap-2">
					<span
						v-for="chip in chips"
						:key="chip.key"
						class="flex items-center gap-1 rounded-full bg-primary/12 px-3 py-1 text-xs font-medium text-primary"
					>
						{{ chip.label }}
						<button type="button" :aria-label="`Remove ${chip.label} filter`" @click="chip.clear()"><XIcon class="h-3 w-3" /></button>
					</span>
				</div>

				<!-- grid -->
				<ProductGrid v-if="results.length" :products="results" />
				<div
					v-else
					class="flex flex-col items-center gap-3 rounded-3xl border border-dashed border-border bg-card/50 px-6 py-16 text-center"
				>
					<SearchXIcon class="h-10 w-10 text-muted-foreground/50" />
					<p class="font-medium">No results{{ q ? ` for “${q}”` : "" }}</p>
					<p class="max-w-sm text-sm text-muted-foreground">
						Try a different keyword, brand, or loosen the filters.
					</p>
					<Button variant="outline" size="sm" class="rounded-full" @click="clearFilters">
						Clear filters
					</Button>
				</div>
			</div>
		</div>
	</div>
</template>
