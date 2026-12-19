<script setup lang="ts">
import { StarIcon } from "lucide-vue-next";
import { useCatalogStore } from "~/stores/catalog";
import { Button } from "@/components/ui/button";
import { tintBgClasses, tintTextClasses, type ShoeGender } from "~/lib/shoes";

const catalog = useCatalogStore();

const tabs = [
	{ value: "all", label: "All" },
	{ value: "new", label: "New Arrivals" },
	{ value: "bestseller", label: "Bestsellers" },
	{ value: "sale", label: "Sale" },
] as const;

const genders: { value: ShoeGender | "all"; label: string }[] = [
	{ value: "all", label: "Everyone" },
	{ value: "men", label: "Men" },
	{ value: "women", label: "Women" },
	{ value: "unisex", label: "Unisex" },
];

const colors = [
	{ value: "all", label: "Any color", class: "" },
	{ value: "primary", label: "Terracotta", class: "bg-primary" },
	{ value: "secondary", label: "Stone", class: "bg-secondary-foreground/40" },
	{ value: "warning", label: "Amber", class: "bg-warning" },
	{ value: "chart-3", label: "Green", class: "bg-chart-3" },
	{ value: "chart-5", label: "Blue", class: "bg-chart-5" },
];

</script>

<template>
	<section id="catalog" class="border-b border-border bg-background py-14">
		<div class="mx-auto max-w-7xl px-4 sm:px-6">
			<div class="mb-6 flex flex-wrap items-end justify-between gap-4">
				<div>
					<p class="text-xs font-semibold uppercase tracking-widest text-primary">
						Trending now
					</p>
					<h2 class="mt-1 font-heading text-2xl font-bold tracking-tight sm:text-3xl">
						This week's movers
					</h2>
				</div>
				<Button variant="outline" class="rounded-full" as-child>
					<NuxtLink to="/products">View all products</NuxtLink>
				</Button>
			</div>

			<!-- tabs -->
			<div class="mb-4 flex flex-wrap items-center gap-2">
				<div class="flex rounded-full border border-border bg-card p-1">
					<button
						v-for="t in tabs"
						:key="t.value"
						class="rounded-full px-4 py-1.5 text-sm font-medium transition-colors"
						:class="catalog.tab === t.value ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'"
						@click="catalog.setTab(t.value)"
					>
						{{ t.label }}
					</button>
				</div>
				<div class="mx-2 hidden h-5 w-px bg-border sm:block" />
				<div class="flex flex-wrap gap-1.5">
					<button
						v-for="g in genders"
						:key="g.value"
						class="rounded-full border px-3 py-1.5 text-xs font-medium transition-colors"
						:class="catalog.gender === g.value ? 'border-primary bg-primary/10 text-primary' : 'border-border text-muted-foreground hover:border-primary/40'"
						@click="catalog.setGender(g.value)"
					>
						{{ g.label }}
					</button>
				</div>
			</div>

			<!-- color chips -->
			<div class="mb-8 flex flex-wrap items-center gap-2">
				<span class="text-xs font-medium text-muted-foreground">Color:</span>
				<button
					v-for="c in colors"
					:key="c.value"
					class="flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors"
					:class="catalog.color === c.value ? 'border-primary bg-primary/10 text-primary' : 'border-border text-muted-foreground hover:border-primary/40'"
					@click="catalog.setColor(c.value)"
				>
					<span v-if="c.class" class="h-3 w-3 rounded-full" :class="c.class" />
					{{ c.label }}
				</button>
			</div>

			<!-- grid -->
			<div
				v-auto-animate
				class="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4"
			>
				<article
					v-for="p in catalog.filteredProducts"
					:key="p.id"
					class="group flex flex-col rounded-3xl border border-border bg-card p-3 shadow-xs transition-shadow hover:shadow-md"
				>
					<div
						class="relative flex aspect-[4/3.4] items-center justify-center overflow-hidden rounded-2xl"
						:class="tintBgClasses[p.tint]"
					>
						<span
							v-if="p.discount"
							class="absolute left-2.5 top-2.5 rounded-full bg-destructive px-2 py-0.5 text-[10px] font-bold text-destructive-foreground"
						>
							-{{ p.discount }}%
						</span>
						<span
							v-else-if="p.tags.includes('new')"
							class="absolute left-2.5 top-2.5 rounded-full bg-primary px-2 py-0.5 text-[10px] font-bold text-primary-foreground"
						>
							NEW
						</span>
						<NuxtLink :to="`/e-commerce/${p.id}`" class="block h-3/4 w-3/4 transition-transform duration-300 group-hover:scale-105">
							<HomeShoeVisual :tint="p.tint" :image="p.image" :class="tintTextClasses[p.tint]" />
						</NuxtLink>
					</div>
					<div class="flex flex-1 flex-col px-1.5 pb-1 pt-3">
						<NuxtLink :to="`/e-commerce/${p.id}`">
							<h3 class="truncate text-sm font-bold">{{ p.name }}</h3>
							<p class="mt-0.5 truncate text-xs text-muted-foreground">
								{{ p.brand }} · {{ p.material }}
							</p>
						</NuxtLink>
						<div class="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
							<StarIcon class="h-3 w-3 fill-warning text-warning" />
							{{ p.rating }}
						</div>
						<div class="mt-auto flex items-end justify-between pt-3">
							<div>
								<span class="text-base font-bold">${{ p.price }}</span>
								<span
									v-if="p.compareAt"
									class="ml-1.5 text-xs text-muted-foreground line-through"
								>
									${{ p.compareAt }}
								</span>
							</div>
							<HomeQuickAddButton :product="p" />
						</div>
					</div>
				</article>
			</div>

			<p
				v-if="catalog.filteredProducts.length === 0"
				class="mt-8 text-center text-sm text-muted-foreground"
			>
				No shoes match these filters — try widening your selection.
			</p>
		</div>
	</section>
</template>
