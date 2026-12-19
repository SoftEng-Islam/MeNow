<script setup lang="ts">
import { ArrowRightIcon, ZapIcon, TruckIcon, ShieldCheckIcon } from "lucide-vue-next";
import { Button } from "@/components/ui/button";
import { shoes, tintTextClasses } from "~/lib/shoes";

const featured = computed(() => shoes.find(s => s.id === "aero-knit-01")!);
</script>

<template>
	<section
		class="relative overflow-hidden border-b border-border"
		style="background: color-mix(in oklch, var(--primary) 10%, var(--background))"
	>
		<!-- soft radial wash -->
		<div
			class="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-primary/15 blur-3xl"
			aria-hidden="true"
		/>
		<div
			class="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-warning/10 blur-3xl"
			aria-hidden="true"
		/>

		<div
			class="relative mx-auto grid max-w-7xl gap-10 px-4 pb-16 pt-14 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:pb-24 lg:pt-20"
		>
			<!-- Copy -->
			<div class="max-w-xl space-y-6">
				<div
					class="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-card/70 px-3 py-1 text-xs font-medium text-primary"
				>
					<ZapIcon class="h-3.5 w-3.5" />
					Flash drop — up to 30% off running & trail
				</div>

				<h1 class="font-heading text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
					Step into your
					<span class="text-primary">best pair</span>
					<span class="block text-muted-foreground">ever.</span>
				</h1>

				<p class="max-w-md text-base text-muted-foreground sm:text-lg">
					Authenticated footwear across 40+ brands — cushioned runners,
					waterproof boots, evening loafers. Sized right the first time,
					or exchanges are on us.
				</p>

				<div class="flex flex-wrap items-center gap-3">
					<Button size="lg" class="h-12 gap-3 rounded-full pl-2 pr-5" as-child>
						<NuxtLink to="/products">
							<span
								class="flex h-9 w-9 items-center justify-center rounded-full bg-primary-foreground/20"
							>
								<ArrowRightIcon class="h-4 w-4" />
							</span>
							Shop the drop
						</NuxtLink>
					</Button>
					<Button
						size="lg"
						variant="outline"
						class="h-12 rounded-full px-6"
						as-child
					>
						<NuxtLink to="/#size-guide">Size guide</NuxtLink>
					</Button>
				</div>

				<div class="flex flex-wrap gap-x-6 gap-y-2 pt-2 text-xs text-muted-foreground">
					<span class="inline-flex items-center gap-1.5">
						<TruckIcon class="h-3.5 w-3.5 text-primary" /> Free shipping over $75
					</span>
					<span class="inline-flex items-center gap-1.5">
						<ShieldCheckIcon class="h-3.5 w-3.5 text-primary" /> 30-day exchanges
					</span>
				</div>
			</div>

			<!-- Visual -->
			<div class="relative mx-auto w-full max-w-md lg:max-w-none">
				<!-- tinted media blob -->
				<div
					class="relative aspect-square w-full rounded-[2rem] border border-border bg-card/60 shadow-xl backdrop-blur-sm"
					style="background: color-mix(in oklch, var(--primary) 14%, var(--card))"
				>
					<div
						class="absolute inset-0 flex items-center justify-center p-10"
					>
						<HomeShoeVisual
							:tint="featured.tint"
							:image="featured.image"
							:class="['h-full w-full drop-shadow-xl', tintTextClasses[featured.tint]]"
						/>
					</div>
					<!-- floor shadow -->
					<div
						class="absolute bottom-10 left-1/2 h-4 w-2/3 -translate-x-1/2 rounded-full bg-foreground/10 blur-md"
						aria-hidden="true"
					/>
				</div>

				<!-- floating promo pill -->
				<div
					class="absolute -left-3 top-8 animate-[float_6s_ease-in-out_infinite] rounded-2xl border border-border bg-card px-4 py-3 shadow-lg sm:-left-8"
				>
					<p class="text-2xl font-bold font-heading text-primary">30%</p>
					<p class="text-[11px] font-medium text-muted-foreground">
						OFF AeroKnit Runner
					</p>
				</div>

				<!-- floating rating pill -->
				<div
					class="absolute -right-2 bottom-16 animate-[float_7s_ease-in-out_infinite] rounded-2xl border border-border bg-card px-4 py-3 shadow-lg sm:-right-6"
				>
					<p class="text-lg font-bold font-heading">4.8 ★</p>
					<p class="text-[11px] font-medium text-muted-foreground">
						2.3k verified reviews
					</p>
				</div>

				<!-- price tag chip -->
				<div
					class="absolute -bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-3 rounded-full border border-border bg-card px-5 py-2.5 shadow-lg"
				>
					<span class="text-sm font-semibold">${{ featured.price }}</span>
					<span class="text-sm text-muted-foreground line-through">${{ featured.compareAt }}</span>
					<span class="rounded-full bg-primary/15 px-2 py-0.5 text-xs font-bold text-primary">
						-{{ featured.discount }}%
					</span>
				</div>
			</div>
		</div>
	</section>
</template>

<style scoped>
@keyframes float {
	0%,
	100% {
		transform: translateY(0);
	}
	50% {
		transform: translateY(-10px);
	}
}
</style>
