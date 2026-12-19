<script setup lang="ts">
import {
	ArrowLeftIcon,
	BadgeCheckIcon,
	BanknoteIcon,
	CircleCheckIcon,
	ClockIcon,
	MapPinIcon,
	PackageSearchIcon,
	RotateCcwIcon,
} from "lucide-vue-next";
import { orderDate, orderProduct, orders } from "~/lib/orders";
import { tintBgClasses, tintTextClasses } from "~/lib/shoes";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const route = useRoute();
const orderId = computed(() => String(route.params.id ?? ""));
const order = computed(() => orders.find(o => o.id === orderId.value));
const toast = useToast();

useSeoMeta({ title: computed(() => `Refund details — ${orderId.value} — MeNow`) });

const isReturned = computed(() => order.value?.status === "returned");

const refundAmount = computed(() =>
	order.value ? order.value.items.reduce((s, i) => s + i.price * i.qty, 0) : 0,
);
const shippingRefund = computed(() => (order.value && refundAmount.value >= 100 ? 0 : 9.95));
const totalRefund = computed(() => +(refundAmount.value + shippingRefund.value).toFixed(2));
const refundMethod = "original" as const;

// mock refund timeline
const refundSteps = [
	{ label: "Return requested", done: true, date: "Dec 18, 2026" },
	{ label: "Item received & inspected", done: true, date: "Dec 21, 2026" },
	{ label: "Refund approved", done: true, date: "Dec 22, 2026" },
	{ label: "Refund issued", done: isReturned.value, date: isReturned.value ? "Dec 23, 2026" : "Pending" },
];
</script>

<template>
	<div class="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:py-12">
		<NuxtLink
			:to="`/orders/${orderId}`"
			class="mb-4 inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-primary"
		>
			<ArrowLeftIcon class="h-3.5 w-3.5" /> Back to order {{ orderId }}
		</NuxtLink>

		<h1 class="font-heading text-2xl font-bold sm:text-3xl">Refund details</h1>
		<p class="mt-1 text-sm text-muted-foreground">
			Order {{ orderId }}<template v-if="order"> · placed {{ orderDate(order.placedAt) }}</template>
		</p>

		<!-- not found -->
		<div
			v-if="!order"
			class="mt-8 flex flex-col items-center gap-3 rounded-3xl border border-dashed border-border bg-card/50 px-6 py-16 text-center"
		>
			<PackageSearchIcon class="h-10 w-10 text-muted-foreground/50" />
			<p class="font-medium">Order not found</p>
			<NuxtLink to="/orders">
				<Button variant="outline" size="sm" class="rounded-full">Back to orders</Button>
			</NuxtLink>
		</div>

		<!-- no refund -->
		<div
			v-else-if="!isReturned"
			class="mt-8 flex flex-col items-center gap-3 rounded-3xl border border-dashed border-border bg-card/50 px-6 py-16 text-center"
		>
			<BanknoteIcon class="h-10 w-10 text-muted-foreground/50" />
			<p class="font-medium">No refund on this order</p>
			<p class="max-w-sm text-sm text-muted-foreground">
				This order is {{ order.status.replace("-", " ") }}. Refund details appear here once a return is completed.
			</p>
			<NuxtLink :to="order.status === 'delivered' ? `/orders/${orderId}/return` : `/orders/${orderId}`">
				<Button variant="outline" size="sm" class="rounded-full">
					{{ order.status === 'delivered' ? 'Start a return' : 'Back to order' }}
				</Button>
			</NuxtLink>
		</div>

		<template v-else>
			<!-- refund status hero -->
			<Card class="mt-6 border-chart-3/30 bg-chart-3/8">
				<CardContent class="flex flex-col items-start gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
					<div class="flex items-center gap-3">
						<span class="flex size-12 items-center justify-center rounded-full bg-chart-3/15">
							<CircleCheckIcon class="h-6 w-6 text-chart-3" />
						</span>
						<div>
							<p class="font-heading text-xl font-bold text-chart-3">${{ totalRefund.toFixed(2) }} refunded</p>
							<p class="text-sm text-muted-foreground">Completed Dec 23, 2026 · to Visa •••• 4242</p>
						</div>
					</div>
					<Badge variant="secondary" class="gap-1 rounded-full bg-chart-3/15 px-3 py-1 text-chart-3">
						<BadgeCheckIcon class="h-3.5 w-3.5" /> Refund completed
					</Badge>
				</CardContent>
			</Card>

			<div class="mt-6 grid gap-6 lg:grid-cols-[1fr_300px]">
				<!-- returned items -->
				<Card>
					<CardHeader>
						<CardTitle class="text-base">Returned items</CardTitle>
					</CardHeader>
					<CardContent>
						<ul class="divide-y divide-border">
							<li v-for="(item, i) in order.items" :key="item.productId + i" class="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
								<span
									class="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-lg"
									:class="orderProduct(item) ? tintBgClasses[orderProduct(item)!.tint] : 'bg-muted'"
								>
									<HomeShoeVisual
										v-if="orderProduct(item)"
										:tint="orderProduct(item)!.tint"
										:image="orderProduct(item)!.image"
										:class="['h-8 w-8', tintTextClasses[orderProduct(item)!.tint]]"
									/>
								</span>
								<div class="min-w-0 flex-1">
									<p class="truncate text-sm font-medium">{{ orderProduct(item)?.name ?? item.productId }}</p>
									<p class="text-xs text-muted-foreground">
										{{ item.size > 0 ? `EU ${item.size}` : "One size" }} · Qty {{ item.qty }}
									</p>
								</div>
								<p class="shrink-0 text-sm font-semibold">−${{ (item.price * item.qty).toFixed(2) }}</p>
							</li>
						</ul>
						<p v-if="order.returnReason" class="mt-3 flex items-center gap-1.5 rounded-lg bg-warning/10 px-3 py-2 text-xs text-warning">
							<RotateCcwIcon class="h-3.5 w-3.5" /> {{ order.returnReason }}
						</p>
					</CardContent>
				</Card>

				<!-- refund breakdown -->
				<div class="space-y-6">
					<Card>
						<CardHeader>
							<CardTitle class="text-base">Refund breakdown</CardTitle>
						</CardHeader>
						<CardContent class="space-y-2.5 text-sm">
							<div class="flex justify-between">
								<span class="text-muted-foreground">Items refund</span>
								<span>${{ refundAmount.toFixed(2) }}</span>
							</div>
							<div class="flex justify-between">
								<span class="text-muted-foreground">Shipping refund</span>
								<span>{{ shippingRefund === 0 ? "FREE returned" : `$${shippingRefund.toFixed(2)}` }}</span>
							</div>
							<div class="flex justify-between">
								<span class="text-muted-foreground">Restocking fee</span>
								<span class="text-chart-3">$0.00</span>
							</div>
							<Separator />
							<div class="flex justify-between text-base font-bold">
								<span>Total refund</span>
								<span class="text-chart-3">${{ totalRefund.toFixed(2) }}</span>
							</div>
							<p class="pt-1 text-xs text-muted-foreground">
								Refunded to {{ refundMethod === "original" ? "Visa •••• 4242" : "MeNow Credits" }}. Allow 5–10 business days to appear on your statement.
							</p>
						</CardContent>
					</Card>

					<Card>
						<CardHeader>
							<CardTitle class="text-base">Refund timeline</CardTitle>
						</CardHeader>
						<CardContent>
							<ul class="space-y-3">
								<li v-for="s in refundSteps" :key="s.label" class="flex items-start gap-3">
									<span
										class="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full"
										:class="s.done ? 'bg-chart-3/15 text-chart-3' : 'bg-muted text-muted-foreground'"
									>
										<CircleCheckIcon v-if="s.done" class="h-3.5 w-3.5" />
										<ClockIcon v-else class="h-3.5 w-3.5" />
									</span>
									<div>
										<p class="text-sm font-medium" :class="s.done ? '' : 'text-muted-foreground'">{{ s.label }}</p>
										<p class="text-xs text-muted-foreground">{{ s.date }}</p>
									</div>
								</li>
							</ul>
						</CardContent>
					</Card>

					<Card>
						<CardHeader>
							<CardTitle class="text-base">Need help?</CardTitle>
						</CardHeader>
						<CardContent class="space-y-2 text-sm">
							<p class="flex items-center gap-1.5 text-muted-foreground">
								<MapPinIcon class="h-4 w-4 text-primary" /> Returns center: 10am–10pm daily
							</p>
							<Button
								variant="outline"
								size="sm"
								class="w-full rounded-full"
								@click="toast.add({ title: 'Support', description: 'Returns center: support@menow.com · +20 100 000 0000' })"
							>
								Contact support
							</Button>
						</CardContent>
					</Card>
				</div>
			</div>
		</template>
	</div>
</template>
