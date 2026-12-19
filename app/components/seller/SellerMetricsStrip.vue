<script setup lang="ts">
import {
	BadgeCheckIcon,
	Clock3Icon,
	PackageCheckIcon,
	StarIcon,
	ThumbsUpIcon,
	TruckIcon,
} from "lucide-vue-next";
import { compactNumber, type Seller } from "~/lib/sellers";

const props = defineProps<{ seller: Seller }>();

const metrics = computed(() => [
	{
		key: "rating",
		label: "Seller rating",
		value: props.seller.rating.toFixed(1),
		suffix: "★",
		detail: `${compactNumber(props.seller.reviewCount)} reviews`,
		icon: StarIcon,
		tone: "bg-warning/10 text-warning",
	},
	{
		key: "positive",
		label: "Positive feedback",
		value: `${props.seller.positiveFeedback}%`,
		detail: "Last 12 months",
		icon: ThumbsUpIcon,
		tone: "bg-chart-3/10 text-chart-3",
	},
	{
		key: "on-time",
		label: "On-time shipping",
		value: `${props.seller.onTimeShipping}%`,
		detail: "Dispatched as promised",
		icon: TruckIcon,
		tone: "bg-primary/10 text-primary",
	},
	{
		key: "response",
		label: "Avg. response",
		value: props.seller.responseTime,
		detail: "Buyer messages",
		icon: Clock3Icon,
		tone: "bg-chart-5/10 text-chart-5",
	},
	{
		key: "orders",
		label: "Orders fulfilled",
		value: compactNumber(props.seller.ordersFulfilled),
		detail: "Since joining MeNow",
		icon: PackageCheckIcon,
		tone: "bg-secondary text-secondary-foreground",
	},
]);

const verifiedLabel = computed(() => (props.seller.badge === "official" ? "Official store" : "Verified seller"));
</script>

<template>
	<section class="mx-auto max-w-7xl px-4 pt-4 sm:px-6">
		<div class="flex flex-wrap items-center justify-between gap-2 px-1">
			<p class="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
				<BadgeCheckIcon class="h-3.5 w-3.5" /> Store performance
			</p>
			<p class="text-xs text-muted-foreground">{{ verifiedLabel }} · metrics updated weekly</p>
		</div>

		<div v-auto-animate class="mt-2 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
			<div
				v-for="metric in metrics"
				:key="metric.key"
				class="rounded-2xl border border-border bg-card p-4 shadow-xs"
			>
				<div class="flex items-start justify-between gap-2">
					<p class="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">{{ metric.label }}</p>
					<span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full" :class="metric.tone">
						<component :is="metric.icon" class="h-4 w-4" />
					</span>
				</div>
				<p class="mt-2 font-heading text-xl font-bold tracking-tight">
					{{ metric.value }}<span v-if="metric.suffix" class="ml-0.5 text-sm">{{ metric.suffix }}</span>
				</p>
				<p class="mt-0.5 text-[11px] text-muted-foreground">{{ metric.detail }}</p>
			</div>
		</div>
	</section>
</template>
