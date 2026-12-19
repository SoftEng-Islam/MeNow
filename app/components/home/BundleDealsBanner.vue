<script setup lang="ts">
import { ArrowRightIcon, PackageIcon } from "lucide-vue-next";
import { Button } from "@/components/ui/button";

const tiers = [
	{ label: "2 pairs", price: "15% off", desc: "Any two styles, same or mixed" },
	{ label: "3+ pairs", price: "20% off", desc: "Stack the savings, keep the receipt" },
	{ label: "+ Care kit", price: "Free kit", desc: "Add FreshStep care kit for $0" },
];
</script>

<template>
	<section class="border-b border-border py-14">
		<div class="mx-auto max-w-7xl px-4 sm:px-6">
			<div
				class="relative overflow-hidden rounded-[2rem] border border-primary/20 px-6 py-10 text-center shadow-sm sm:px-12"
				style="background: color-mix(in oklch, var(--primary) 12%, var(--card))"
			>
				<div
					class="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full bg-primary/15 blur-3xl"
					aria-hidden="true"
				/>
				<div
					class="pointer-events-none absolute -bottom-16 -right-16 h-56 w-56 rounded-full bg-warning/15 blur-3xl"
					aria-hidden="true"
				/>

				<div class="relative">
					<span
						class="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-1.5 text-xs font-bold text-primary-foreground"
					>
						<PackageIcon class="h-3.5 w-3.5" /> Bundle & save
					</span>
					<h2 class="mt-4 font-heading text-3xl font-bold tracking-tight sm:text-4xl">
						2 pairs + a care kit. One box.
					</h2>
					<p class="mx-auto mt-3 max-w-lg text-sm text-muted-foreground sm:text-base">
						Stock up for the season — bundle pricing applies automatically at
						checkout, no code needed.
					</p>

					<div
						v-auto-animate
						class="mx-auto mt-8 grid max-w-2xl gap-3 sm:grid-cols-3"
					>
						<div
							v-for="t in tiers"
							:key="t.label"
							class="rounded-2xl border border-border bg-card/80 px-4 py-4 backdrop-blur-sm"
						>
							<p class="font-heading text-lg font-bold text-primary">{{ t.price }}</p>
							<p class="text-sm font-semibold">{{ t.label }}</p>
							<p class="mt-1 text-xs text-muted-foreground">{{ t.desc }}</p>
						</div>
					</div>

					<Button class="mt-8 h-11 gap-2 rounded-full px-7" size="lg" as-child>
						<NuxtLink to="/products">
							Build your bundle <ArrowRightIcon class="h-4 w-4" />
						</NuxtLink>
					</Button>
				</div>
			</div>
		</div>
	</section>
</template>
