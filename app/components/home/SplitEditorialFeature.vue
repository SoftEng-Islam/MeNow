<script setup lang="ts">
import { WindIcon, FootprintsIcon, DropletsIcon, ArrowRightIcon } from "lucide-vue-next";
import { Button } from "@/components/ui/button";

const features = [
	{
		icon: WindIcon,
		title: "AeroKnit cushioning",
		body: "Dual-density foam returns 78% of impact energy — mile 1 feels like mile 10.",
		tint: "bg-primary/12 text-primary",
	},
	{
		icon: FootprintsIcon,
		title: "Arch support, mapped",
		body: "3D-scanned lasts with medial posts tuned for neutral, stability and motion control.",
		tint: "bg-chart-3/12 text-chart-3",
	},
	{
		icon: DropletsIcon,
		title: "Waterproof membranes",
		body: "Gore-Tex and eVent boots keep weather out without the swampy feel.",
		tint: "bg-chart-5/12 text-chart-5",
	},
];
</script>

<template>
	<section class="border-b border-border bg-secondary/40 py-16">
		<div class="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:gap-12">
			<!-- Editorial panel -->
			<div
				class="relative flex flex-col justify-between overflow-hidden rounded-[2rem] border border-border p-8 shadow-sm sm:p-10"
				style="background: color-mix(in oklch, var(--primary) 12%, var(--card))"
			>
				<div>
					<p class="text-xs font-semibold uppercase tracking-widest text-primary">
						Engineered for motion
					</p>
					<h2 class="mt-3 max-w-md font-heading text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
						Technology you can feel at mile zero.
					</h2>
					<p class="mt-4 max-w-md text-sm text-muted-foreground sm:text-base">
						Every MeNow performance shoe is lab-tested for 500+ km of
						abrasion, cushioning decay and waterproof integrity before it
						earns a place in the catalog.
					</p>
				</div>
				<div class="mt-8 flex flex-wrap items-center gap-4">
					<Button class="h-11 gap-2 rounded-full px-6" as-child>
						<NuxtLink to="/products">
							Explore tech <ArrowRightIcon class="h-4 w-4" />
						</NuxtLink>
					</Button>
					<div class="flex items-center gap-2 text-xs text-muted-foreground">
						<span class="flex -space-x-2">
							<span
								v-for="i in 4"
								:key="i"
								class="flex h-8 w-8 items-center justify-center rounded-full border-2 border-card bg-primary/20 text-[10px] font-bold text-primary"
							>
								{{ "ABCD"[i - 1] }}
							</span>
						</span>
						4.7 avg rating · 18k reviews
					</div>
				</div>
			</div>

			<!-- Feature stack -->
			<div class="flex flex-col gap-4">
				<div
					v-for="f in features"
					:key="f.title"
					class="flex gap-4 rounded-2xl border border-border bg-card p-5 shadow-xs transition-shadow hover:shadow-md"
				>
					<span
						class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
						:class="f.tint"
					>
						<component :is="f.icon" class="h-5 w-5" />
					</span>
					<div>
						<h3 class="font-heading text-base font-bold">{{ f.title }}</h3>
						<p class="mt-1 text-sm text-muted-foreground">{{ f.body }}</p>
					</div>
				</div>
			</div>
		</div>
	</section>
</template>
