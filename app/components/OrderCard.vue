<script setup lang="ts">
import {
	BanknoteIcon,
	PackageCheckIcon,
	PackageIcon,
	PackageOpenIcon,
	PackageSearchIcon,
	RotateCcwIcon,
	ShoppingBagIcon,
	TruckIcon,
} from "lucide-vue-next";
import { orderDate, orderProduct, orderTotal, type Order, type OrderStatus } from "~/lib/orders";
import { tintBgClasses, tintTextClasses } from "~/lib/shoes";
import type { Component } from "vue";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const props = withDefaults(defineProps<{ order: Order; detailLink?: boolean }>(), {
	detailLink: true,
});

const cart = useCartStore();
const toast = useToast();

const statusMeta: Record<OrderStatus, { label: string; icon: Component; class: string }> = {
	processing: { label: "Processing", icon: PackageIcon, class: "bg-primary/12 text-primary" },
	shipped: { label: "Shipped", icon: PackageOpenIcon, class: "bg-primary/12 text-primary" },
	"out-for-delivery": { label: "Out for delivery", icon: TruckIcon, class: "bg-chart-3/15 text-chart-3" },
	delivered: { label: "Delivered", icon: PackageCheckIcon, class: "bg-chart-3/15 text-chart-3" },
	returned: { label: "Returned", icon: RotateCcwIcon, class: "bg-warning/15 text-warning" },
	cancelled: { label: "Cancelled", icon: PackageSearchIcon, class: "bg-destructive/12 text-destructive" },
};

const meta = computed(() => statusMeta[props.order.status]);

function track() {
	navigateTo(`/orders/${props.order.id}/track`);
}

function buyAgain() {
	for (const item of props.order.items) {
		cart.addItem(item.productId, item.size, item.qty);
	}
	toast.add({
		title: "Added to bag",
		description: `${props.order.items.length} item${props.order.items.length > 1 ? "s" : ""} from order ${props.order.id}`,
	});
}

function requestReturn() {
	navigateTo(`/orders/${props.order.id}/return`);
}

function refundDetails() {
	navigateTo(`/orders/${props.order.id}/refund`);
}
</script>

<template>
	<article class="rounded-2xl border border-border bg-card p-4 sm:p-6">
		<!-- order header -->
		<div class="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
			<div class="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
				<NuxtLink
					v-if="props.detailLink"
					:to="`/orders/${order.id}`"
					class="font-semibold hover:text-primary"
				>
					Order {{ order.id }}
				</NuxtLink>
				<span v-else class="font-semibold">Order {{ order.id }}</span>
				<span class="text-muted-foreground">Placed on {{ orderDate(order.placedAt) }}</span>
				<span class="font-semibold">Total ${{ orderTotal(order).toFixed(2) }}</span>
			</div>
			<Badge variant="secondary" class="gap-1.5 rounded-full px-3 py-1" :class="meta.class">
				<component :is="meta.icon" class="h-3.5 w-3.5" />
				{{ meta.label }}
			</Badge>
		</div>

		<!-- carrier / return note -->
		<p v-if="order.status === 'returned' && order.returnReason" class="mt-3 flex items-center gap-1.5 text-xs text-muted-foreground">
			<RotateCcwIcon class="h-3.5 w-3.5" /> {{ order.returnReason }}
		</p>
		<p v-else-if="order.carrier && order.tracking" class="mt-3 flex items-center gap-1.5 text-xs text-muted-foreground">
			<TruckIcon class="h-3.5 w-3.5" />
			{{ order.carrier }} · Tracking {{ order.tracking }}
		</p>

		<!-- items -->
		<ul class="mt-4 space-y-3">
			<li v-for="(item, i) in order.items" :key="i" class="flex items-center gap-3">
				<NuxtLink
					:to="orderProduct(item) ? `/e-commerce/${item.productId}` : '#'"
					class="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl"
					:class="orderProduct(item) ? tintBgClasses[orderProduct(item)!.tint] : 'bg-muted'"
				>
					<HomeShoeVisual
						v-if="orderProduct(item)"
						:tint="orderProduct(item)!.tint"
						:image="orderProduct(item)!.image"
						:class="['h-10 w-10', tintTextClasses[orderProduct(item)!.tint]]"
					/>
					<PackageIcon v-else class="h-6 w-6 text-muted-foreground" />
				</NuxtLink>
				<div class="min-w-0 flex-1">
					<p class="truncate text-sm font-medium">
						{{ orderProduct(item)?.name ?? item.productId }}
					</p>
					<p class="text-xs text-muted-foreground">
						<template v-if="item.size > 0">Size EU {{ item.size }}</template>
						<template v-else>One size</template>
						· Qty {{ item.qty }} · ${{ item.price }} each
					</p>
				</div>
				<p class="shrink-0 text-sm font-semibold">${{ (item.price * item.qty).toFixed(2) }}</p>
			</li>
		</ul>

		<!-- actions -->
		<div class="mt-5 flex flex-wrap gap-2 border-t border-border pt-4">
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
				v-if="order.status === 'delivered'"
				variant="ghost"
				size="sm"
				class="rounded-full text-muted-foreground"
				@click="requestReturn"
			>
				<RotateCcwIcon class="mr-1.5 h-4 w-4" /> Return or replace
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
		</div>
	</article>
</template>
