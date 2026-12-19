<script setup lang="ts">
import {
	ArrowLeftIcon,
	BadgeCheckIcon,
	BanknoteIcon,
	MapPinIcon,
	PackageCheckIcon,
	PackageIcon,
	PackageOpenIcon,
	PackageSearchIcon,
	PrinterIcon,
	RotateCcwIcon,
	ShoppingBagIcon,
	TruckIcon,
} from "lucide-vue-next";
import { orderDate, orderProduct, orders, type OrderStatus } from "~/lib/orders";
import { tintBgClasses, tintTextClasses } from "~/lib/shoes";
import type { Component } from "vue";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const route = useRoute();
const orderId = computed(() => String(route.params.id ?? ""));
const order = computed(() => orders.find(o => o.id === orderId.value));

useSeoMeta({
	title: computed(() => order.value ? `Order ${order.value.id} — MeNow` : "Order — MeNow"),
});

const statusMeta: Record<OrderStatus, { label: string; icon: Component; class: string }> = {
	processing: { label: "Processing", icon: PackageIcon, class: "bg-primary/12 text-primary" },
	shipped: { label: "Shipped", icon: PackageOpenIcon, class: "bg-primary/12 text-primary" },
	"out-for-delivery": { label: "Out for delivery", icon: TruckIcon, class: "bg-chart-3/15 text-chart-3" },
	delivered: { label: "Delivered", icon: PackageCheckIcon, class: "bg-chart-3/15 text-chart-3" },
	returned: { label: "Returned", icon: RotateCcwIcon, class: "bg-warning/15 text-warning" },
	cancelled: { label: "Cancelled", icon: PackageSearchIcon, class: "bg-destructive/12 text-destructive" },
};

const meta = computed(() => order.value ? statusMeta[order.value.status] : null);

// delivery timeline: index of current step
const steps = [
	{ key: "placed", label: "Order placed", icon: PackageIcon },
	{ key: "processing", label: "Processing", icon: PackageOpenIcon },
	{ key: "shipped", label: "Shipped", icon: TruckIcon },
	{ key: "out", label: "Out for delivery", icon: TruckIcon },
	{ key: "delivered", label: "Delivered", icon: PackageCheckIcon },
] as const;

const statusStepIndex: Record<OrderStatus, number> = {
	processing: 1,
	shipped: 2,
	"out-for-delivery": 3,
	delivered: 4,
	returned: -1,
	cancelled: -1,
};

const subtotal = computed(() => order.value ? order.value.items.reduce((s, i) => s + i.price * i.qty, 0) : 0);
const shipping = computed(() => (order.value && subtotal.value >= 100 ? 0 : 9.95));
const tax = computed(() => +(subtotal.value * 0.14).toFixed(2));
const total = computed(() => +(subtotal.value + shipping.value + tax.value).toFixed(2));

const cart = useCartStore();
const toast = useToast();

function buyAgain() {
	if (!order.value) return;
	for (const item of order.value.items) cart.addItem(item.productId, item.size, item.qty);
	toast.add({ title: "Added to bag", description: `${order.value.items.length} item(s) from order ${order.value.id}` });
}

function track() {
	navigateTo(`/orders/${orderId.value}/track`);
}

function requestReturn() {
	navigateTo(`/orders/${orderId.value}/return`);
}

function refundDetails() {
	navigateTo(`/orders/${orderId.value}/refund`);
}

function printInvoice() {
	window.print();
}
</script>

<template>
	<div class="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:py-12">
		<!-- not found -->
		<div
			v-if="!order"
			class="flex flex-col items-center gap-3 rounded-3xl border border-dashed border-border bg-card/50 px-6 py-16 text-center"
		>
			<PackageSearchIcon class="h-10 w-10 text-muted-foreground/50" />
			<p class="font-medium">Order not found</p>
			<p class="text-sm text-muted-foreground">We couldn't find order “{{ orderId }}”.</p>
			<NuxtLink to="/orders">
				<Button variant="outline" size="sm" class="rounded-full">
					<ArrowLeftIcon class="mr-1.5 h-4 w-4" /> Back to orders
				</Button>
			</NuxtLink>
		</div>

		<template v-else>
			<!-- header -->
			<div class="flex flex-wrap items-center justify-between gap-3">
				<div>
					<NuxtLink to="/orders" class="mb-2 inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-primary">
						<ArrowLeftIcon class="h-3.5 w-3.5" /> All orders
					</NuxtLink>
					<h1 class="font-heading text-2xl font-bold sm:text-3xl">Order {{ order.id }}</h1>
					<p class="mt-1 text-sm text-muted-foreground">
						Placed on {{ orderDate(order.placedAt) }}
					</p>
				</div>
				<div class="flex items-center gap-2">
					<Badge variant="secondary" class="gap-1.5 rounded-full px-3 py-1" :class="meta!.class">
						<component :is="meta!.icon" class="h-3.5 w-3.5" />
						{{ meta!.label }}
					</Badge>
					<Button variant="outline" size="sm" class="rounded-full" @click="printInvoice">
						<PrinterIcon class="mr-1.5 h-4 w-4" /> Invoice
					</Button>
				</div>
			</div>

			<!-- delivery timeline -->
			<Card v-if="statusStepIndex[order.status] >= 0" class="mt-6">
				<CardContent class="p-5">
					<div class="flex items-center">
						<template v-for="(step, i) in steps" :key="step.key">
							<div class="flex flex-1 flex-col items-center gap-1.5 text-center">
								<span
									class="flex size-8 items-center justify-center rounded-full border-2 transition-colors"
									:class="i <= statusStepIndex[order.status] ? 'border-primary bg-primary text-primary-foreground' : 'border-border bg-card text-muted-foreground'"
								>
									<component :is="step.icon" class="h-4 w-4" />
								</span>
								<span
									class="text-[11px] font-medium"
									:class="i <= statusStepIndex[order.status] ? 'text-foreground' : 'text-muted-foreground'"
								>
									{{ step.label }}
								</span>
							</div>
							<div
								v-if="i < steps.length - 1"
								class="mx-1 mb-5 h-0.5 flex-1 rounded-full"
								:class="i < statusStepIndex[order.status] ? 'bg-primary' : 'bg-border'"
							/>
						</template>
					</div>
					<p v-if="order.carrier" class="mt-4 flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
						<TruckIcon class="h-3.5 w-3.5" />
						{{ order.carrier }}<template v-if="order.tracking"> · Tracking {{ order.tracking }}</template>
					</p>
					<p v-else-if="order.returnReason" class="mt-4 flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
						<RotateCcwIcon class="h-3.5 w-3.5" /> {{ order.returnReason }}
					</p>
				</CardContent>
			</Card>

			<div class="mt-6 grid gap-6 lg:grid-cols-[1fr_340px]">
				<!-- items -->
				<Card>
					<CardHeader>
						<CardTitle class="text-base">Items ({{ order.items.reduce((s, i) => s + i.qty, 0) }})</CardTitle>
					</CardHeader>
					<CardContent>
						<ul class="divide-y divide-border">
							<li v-for="(item, i) in order.items" :key="i" class="flex items-center gap-4 py-4 first:pt-0 last:pb-0">
								<NuxtLink
									:to="orderProduct(item) ? `/e-commerce/${item.productId}` : '#'"
									class="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl"
									:class="orderProduct(item) ? tintBgClasses[orderProduct(item)!.tint] : 'bg-muted'"
								>
									<HomeShoeVisual
										v-if="orderProduct(item)"
										:tint="orderProduct(item)!.tint"
										:image="orderProduct(item)!.image"
										:class="['h-12 w-12', tintTextClasses[orderProduct(item)!.tint]]"
									/>
									<PackageIcon v-else class="h-6 w-6 text-muted-foreground" />
								</NuxtLink>
								<div class="min-w-0 flex-1">
									<NuxtLink
										:to="orderProduct(item) ? `/e-commerce/${item.productId}` : '#'"
										class="block truncate text-sm font-semibold hover:text-primary"
									>
										{{ orderProduct(item)?.name ?? item.productId }}
									</NuxtLink>
									<p class="mt-0.5 text-xs text-muted-foreground">
										{{ item.size > 0 ? `Size EU ${item.size}` : "One size" }} · Qty {{ item.qty }}
									</p>
									<p class="mt-1 text-xs text-muted-foreground">${{ item.price }} each</p>
								</div>
								<p class="shrink-0 text-sm font-bold">${{ (item.price * item.qty).toFixed(2) }}</p>
							</li>
						</ul>

						<Separator class="my-4" />
						<div class="flex flex-wrap gap-2">
							<Button
								v-if="['shipped', 'out-for-delivery', 'delivered'].includes(order.status)"
								variant="outline"
								size="sm"
								class="rounded-full"
								@click="track"
							>
								<PackageSearchIcon class="mr-1.5 h-4 w-4" /> Track package
							</Button>
							<Button variant="outline" size="sm" class="rounded-full" @click="buyAgain">
								<ShoppingBagIcon class="mr-1.5 h-4 w-4" /> Buy it again
							</Button>
							<Button
								v-if="order.status === 'returned'"
								variant="outline"
								size="sm"
								class="rounded-full"
								@click="refundDetails"
							>
								<BanknoteIcon class="mr-1.5 h-4 w-4" /> Refund details
							</Button>
							<Button
								v-if="order.status === 'delivered'"
								variant="ghost"
								size="sm"
								class="rounded-full text-muted-foreground"
								@click="requestReturn"
							>
								<RotateCcwIcon class="mr-1.5 h-4 w-4" /> Return or replace
							</Button>
						</div>
					</CardContent>
				</Card>

				<!-- summary sidebar -->
				<div class="space-y-6">
					<Card>
						<CardHeader>
							<CardTitle class="text-base">Order summary</CardTitle>
						</CardHeader>
						<CardContent class="space-y-2.5 text-sm">
							<div class="flex justify-between">
								<span class="text-muted-foreground">Subtotal</span>
								<span>${{ subtotal.toFixed(2) }}</span>
							</div>
							<div class="flex justify-between">
								<span class="text-muted-foreground">Shipping</span>
								<span :class="shipping === 0 ? 'font-medium text-chart-3' : ''">
									{{ shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}` }}
								</span>
							</div>
							<div class="flex justify-between">
								<span class="text-muted-foreground">Estimated tax</span>
								<span>${{ tax.toFixed(2) }}</span>
							</div>
							<Separator />
							<div class="flex justify-between text-base font-bold">
								<span>Total</span>
								<span>${{ total.toFixed(2) }}</span>
							</div>
						</CardContent>
					</Card>

					<Card>
						<CardHeader>
							<CardTitle class="text-base">Delivery address</CardTitle>
						</CardHeader>
						<CardContent class="space-y-1.5 text-sm">
							<p class="flex items-center gap-1.5 font-medium">
								<MapPinIcon class="h-4 w-4 text-primary" /> Ahmed Hassan
							</p>
							<p class="text-muted-foreground">12 Ahmed Orabi St, Apt 4B</p>
							<p class="text-muted-foreground">Zamalek, Cairo</p>
							<p class="text-muted-foreground">Egypt · +20 100 234 5678</p>
						</CardContent>
					</Card>

					<Card>
						<CardHeader>
							<CardTitle class="text-base">Payment</CardTitle>
						</CardHeader>
						<CardContent class="space-y-1.5 text-sm">
							<p class="flex items-center gap-1.5 font-medium">
								<BadgeCheckIcon class="h-4 w-4 text-primary" /> Visa •••• 4242
							</p>
							<p class="text-muted-foreground">Charged on {{ orderDate(order.placedAt) }}</p>
							<p class="text-xs text-muted-foreground">MeNow Credits applied: $0.00</p>
						</CardContent>
					</Card>
				</div>
			</div>
		</template>
	</div>
</template>
