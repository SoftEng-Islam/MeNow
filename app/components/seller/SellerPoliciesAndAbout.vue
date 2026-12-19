<script setup lang="ts">
import {
	BadgeCheckIcon,
	Building2Icon,
	ChevronDownIcon,
	Clock3Icon,
	MapPinIcon,
	RotateCcwIcon,
	ShieldCheckIcon,
	TruckIcon,
} from "lucide-vue-next";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Seller } from "~/lib/sellers";

const props = defineProps<{ seller: Seller }>();

const openPolicy = ref<string | null>("shipping");

const initials = computed(() =>
	props.seller.name
		.split(/\s+/)
		.map(part => part.charAt(0))
		.join("")
		.slice(0, 2)
		.toUpperCase(),
);

const policies = computed(() => [
	{
		id: "shipping",
		title: "Shipping & delivery",
		icon: TruckIcon,
		summary: props.seller.shippingWindow,
		lines: [
			`Dispatch window: ${props.seller.dispatchWindow}.`,
			`Estimated delivery: ${props.seller.shippingWindow} after dispatch.`,
			"Tracking is added to your MeNow order page as soon as the carrier scans the parcel.",
		],
		link: null as string | null,
		linkLabel: "",
	},
	{
		id: "returns",
		title: "Returns & exchanges",
		icon: RotateCcwIcon,
		summary: props.seller.returnWindow,
		lines: [
			"Unworn pairs in their original packaging can be returned or exchanged within the published window.",
			"Size exchanges are free where the replacement size is in stock.",
			"Start a return from your order page and print the prepaid label.",
		],
		link: "/orders?tab=returns",
		linkLabel: "Open the returns centre",
	},
	{
		id: "warranty",
		title: "Warranty",
		icon: ShieldCheckIcon,
		summary: props.seller.warranty,
		lines: [
			`This store covers eligible pairs with ${props.seller.warranty.toLowerCase()}.`,
			"Keep your MeNow order number — it is the proof of purchase for any warranty claim.",
			"Normal wear, accidental damage, and misuse are not covered.",
		],
		link: null as string | null,
		linkLabel: "",
	},
	{
		id: "support",
		title: "Working hours & support",
		icon: Clock3Icon,
		summary: props.seller.workingHours,
		lines: [
			`Support hours: ${props.seller.workingHours}.`,
			`Typical response time: ${props.seller.responseTime}.`,
			"Use the Contact Seller button for sizing, order, wholesale, or return questions.",
		],
		link: null as string | null,
		linkLabel: "",
	},
]);

function togglePolicy(id: string) {
	openPolicy.value = openPolicy.value === id ? null : id;
}
</script>

<template>
	<section class="mx-auto max-w-7xl px-4 pt-8 sm:px-6">
		<div class="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
			<div class="space-y-4">
				<div class="rounded-2xl border border-border bg-card p-6">
					<div class="flex flex-wrap items-center gap-4">
						<div class="flex h-16 w-16 items-center justify-center rounded-2xl bg-secondary text-xl font-bold text-secondary-foreground">
							{{ initials }}
						</div>
						<div>
							<p class="text-xs font-semibold uppercase tracking-widest text-primary">About the seller</p>
							<h2 class="mt-1 font-heading text-2xl font-bold tracking-tight">{{ seller.name }}</h2>
							<p class="mt-1 text-sm text-muted-foreground">{{ seller.tagline }}</p>
						</div>
					</div>

					<p class="mt-4 text-sm leading-relaxed text-muted-foreground">{{ seller.about }}</p>

					<div class="mt-5 grid gap-3 sm:grid-cols-2">
						<div class="flex items-start gap-2.5 rounded-xl bg-secondary/60 p-3">
							<MapPinIcon class="mt-0.5 h-4 w-4 shrink-0 text-primary" />
							<div>
								<p class="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Business location</p>
								<p class="mt-0.5 text-sm font-medium">{{ seller.location }}</p>
							</div>
						</div>
						<div class="flex items-start gap-2.5 rounded-xl bg-secondary/60 p-3">
							<Building2Icon class="mt-0.5 h-4 w-4 shrink-0 text-primary" />
							<div>
								<p class="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Registration</p>
								<p class="mt-0.5 text-sm font-medium">{{ seller.businessRegistration }}</p>
							</div>
						</div>
						<div class="flex items-start gap-2.5 rounded-xl bg-secondary/60 p-3">
							<Clock3Icon class="mt-0.5 h-4 w-4 shrink-0 text-primary" />
							<div>
								<p class="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Working hours</p>
								<p class="mt-0.5 text-sm font-medium">{{ seller.workingHours }}</p>
							</div>
						</div>
						<div class="flex items-start gap-2.5 rounded-xl bg-secondary/60 p-3">
							<BadgeCheckIcon class="mt-0.5 h-4 w-4 shrink-0 text-primary" />
							<div>
								<p class="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">On MeNow since</p>
								<p class="mt-0.5 text-sm font-medium">{{ seller.memberSince }}</p>
							</div>
						</div>
					</div>
				</div>

				<div class="rounded-2xl border border-border bg-card p-6">
					<div class="flex items-center justify-between gap-3">
						<div>
							<p class="text-xs font-semibold uppercase tracking-widest text-primary">Store policies</p>
							<h3 class="mt-1 font-heading text-xl font-bold">Clear terms, no surprises</h3>
						</div>
						<ShieldCheckIcon class="h-6 w-6 text-primary" />
					</div>

					<div v-auto-animate class="mt-4 space-y-3">
						<div v-for="policy in policies" :key="policy.id" class="overflow-hidden rounded-xl border border-border">
							<button
								type="button"
								class="flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-accent"
								:aria-expanded="openPolicy === policy.id"
								@click="togglePolicy(policy.id)"
							>
								<span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
									<component :is="policy.icon" class="h-4 w-4" />
								</span>
								<span class="min-w-0 flex-1">
									<span class="block text-sm font-semibold">{{ policy.title }}</span>
									<span class="block text-xs text-muted-foreground">{{ policy.summary }}</span>
								</span>
								<ChevronDownIcon
									class="h-4 w-4 shrink-0 text-muted-foreground transition-transform"
									:class="cn(openPolicy === policy.id ? 'rotate-180' : '')"
								/>
							</button>

							<div v-if="openPolicy === policy.id" v-auto-animate class="border-t border-border bg-secondary/30 px-4 py-3">
								<ul class="space-y-1.5 text-sm text-muted-foreground">
									<li v-for="line in policy.lines" :key="line" class="flex gap-2">
										<span class="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary" />
										{{ line }}
									</li>
								</ul>
								<Button v-if="policy.link" variant="link" class="mt-1 h-auto p-0 text-primary" as-child>
									<NuxtLink :to="policy.link">{{ policy.linkLabel }} →</NuxtLink>
								</Button>
							</div>
						</div>
					</div>
				</div>
			</div>

			<aside class="space-y-4">
				<div class="rounded-2xl border border-border bg-card p-5">
					<h3 class="text-sm font-bold">At a glance</h3>
					<dl class="mt-3 space-y-3 text-sm">
						<div class="flex items-start justify-between gap-3">
							<dt class="text-muted-foreground">Delivery</dt>
							<dd class="text-right font-medium">{{ seller.shippingWindow }}</dd>
						</div>
						<div class="flex items-start justify-between gap-3">
							<dt class="text-muted-foreground">Dispatch</dt>
							<dd class="text-right font-medium">{{ seller.dispatchWindow }}</dd>
						</div>
						<div class="flex items-start justify-between gap-3">
							<dt class="text-muted-foreground">Returns</dt>
							<dd class="text-right font-medium">{{ seller.returnWindow }}</dd>
						</div>
						<div class="flex items-start justify-between gap-3">
							<dt class="text-muted-foreground">Warranty</dt>
							<dd class="text-right font-medium">{{ seller.warranty }}</dd>
						</div>
						<div class="flex items-start justify-between gap-3">
							<dt class="text-muted-foreground">Support</dt>
							<dd class="text-right font-medium">{{ seller.workingHours }}</dd>
						</div>
					</dl>
				</div>

				<div class="rounded-2xl border border-primary/20 bg-primary/5 p-5">
					<p class="flex items-center gap-2 text-sm font-semibold">
						<ShieldCheckIcon class="h-4 w-4 text-primary" /> MeNow buyer protection
					</p>
					<p class="mt-2 text-sm text-muted-foreground">
						Pay through MeNow and your order is covered for non-delivery, wrong items, and approved returns. Seller metrics and feedback are verified against delivered orders.
					</p>
				</div>

				<Button variant="outline" class="w-full rounded-full" as-child>
					<NuxtLink to="/orders?tab=returns">
						<RotateCcwIcon class="mr-2 h-4 w-4" /> Open returns centre
					</NuxtLink>
				</Button>
			</aside>
		</div>
	</section>
</template>
