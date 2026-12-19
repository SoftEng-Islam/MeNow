<script setup lang="ts">
import {
	ArrowLeftIcon,
	CakeIcon,
	GiftIcon,
	HeartHandshakeIcon,
	MoonStarIcon,
	PartyPopperIcon,
	SearchIcon,
	SnowflakeIcon,
	SparklesIcon,
} from "lucide-vue-next";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { Component } from "vue";

useSeoMeta({ title: "All Gift Card Categories — MeNow" });

const occasions = [
	{ id: "christmas", label: "Christmas", icon: SnowflakeIcon, blurb: "Holiday cheer, delivered" },
	{ id: "any", label: "Any Occasion", icon: SparklesIcon, blurb: "Because every day counts" },
	{ id: "menow", label: "MeNow Gift Card", icon: GiftIcon, blurb: "The classic, always right" },
	{ id: "ramadan", label: "Ramadan", icon: MoonStarIcon, blurb: "Eid-ready gifting" },
	{ id: "congrats", label: "Congratulations", icon: PartyPopperIcon, blurb: "For the wins big and small" },
	{ id: "thanks", label: "Thank you & gratitude", icon: HeartHandshakeIcon, blurb: "Say it with style" },
	{ id: "anniversary", label: "Anniversary", icon: CakeIcon, blurb: "Years of great taste" },
] as { id: string; label: string; icon: Component; blurb: string }[];

const search = ref("");
const filtered = computed(() => {
	const q = search.value.trim().toLowerCase();
	if (!q) return occasions;
	return occasions.filter(o => o.label.toLowerCase().includes(q) || o.blurb.toLowerCase().includes(q));
});
</script>

<template>
	<div class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:py-14">
		<NuxtLink to="/gift-cards" class="mb-4 inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-primary">
			<ArrowLeftIcon class="h-3.5 w-3.5" /> Back to gift cards
		</NuxtLink>

		<div class="flex flex-wrap items-end justify-between gap-4">
			<div>
				<h1 class="font-heading text-2xl font-bold sm:text-3xl">All gift card categories</h1>
				<p class="mt-1 text-sm text-muted-foreground">
					{{ filtered.length }} designs · redeemable across all MeNow
				</p>
			</div>
			<div class="relative w-full sm:w-72">
				<SearchIcon class="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
				<Input v-model="search" placeholder="Search categories…" class="h-10 rounded-full pl-9" />
			</div>
		</div>

		<div class="mt-8 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
			<NuxtLink
				v-for="o in filtered"
				:key="o.id"
				:to="`/gift-cards?occasion=${o.id}`"
				class="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all hover:-translate-y-1 hover:border-primary/50 hover:shadow-lg"
			>
				<span class="block aspect-[5/3] w-full overflow-hidden border-b border-border/60 bg-secondary/40 p-3">
					<GiftCardArt :occasion="o.id" class="h-full w-full transition-transform duration-300 group-hover:scale-105" />
				</span>
				<span class="flex flex-1 flex-col gap-1 px-4 py-4">
					<span class="flex items-center gap-2 text-sm font-bold">
						<component :is="o.icon" class="h-4 w-4 text-primary" />
						{{ o.label }}
					</span>
					<span class="text-xs text-muted-foreground">{{ o.blurb }}</span>
					<span class="mt-2 text-xs font-semibold text-primary opacity-0 transition-opacity group-hover:opacity-100">
						Choose this design →
					</span>
				</span>
			</NuxtLink>
		</div>

		<div
			v-if="!filtered.length"
			class="mt-10 flex flex-col items-center gap-3 rounded-3xl border border-dashed border-border bg-card/50 px-6 py-14 text-center"
		>
			<GiftIcon class="h-10 w-10 text-muted-foreground/50" />
			<p class="font-medium">No categories match “{{ search }}”</p>
			<Button variant="outline" size="sm" class="rounded-full" @click="search = ''">Clear search</Button>
		</div>
	</div>
</template>
