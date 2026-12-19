<script setup lang="ts">
import { TruckIcon, RefreshCcwIcon, BadgeCheckIcon, ShieldCheckIcon } from "lucide-vue-next";

const items = [
	{
		icon: TruckIcon,
		title: "Fast shipping",
		body: "Free express delivery on orders over $75 — 2-4 business days.",
	},
	{
		icon: RefreshCcwIcon,
		title: "Free size exchanges",
		body: "Wrong size? Swap it free within 30 days, label included.",
	},
	{
		icon: BadgeCheckIcon,
		title: "Authenticity guaranteed",
		body: "Every pair is inspected and verified before it ships.",
	},
	{
		icon: ShieldCheckIcon,
		title: "2-year warranty",
		body: "Soles, stitching and waterproofing covered for two full years.",
	},
];
</script>

<template>
	<section class="border-b border-border bg-background py-10">
		<div class="mx-auto max-w-7xl px-4 sm:px-6">
			<div
				v-auto-animate
				class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
			>
				<div
					v-for="item in items"
					:key="item.title"
					class="flex items-start gap-4 rounded-2xl border border-border bg-card p-5 shadow-xs"
				>
					<span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/12 text-primary">
						<component :is="item.icon" class="h-5 w-5" />
					</span>
					<div>
						<p class="text-sm font-semibold">{{ item.title }}</p>
						<p class="mt-0.5 text-xs leading-relaxed text-muted-foreground">
							{{ item.body }}
						</p>
					</div>
				</div>
			</div>
		</div>
	</section>
</template>
