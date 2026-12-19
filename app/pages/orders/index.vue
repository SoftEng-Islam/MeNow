<script setup lang="ts">
import { PackageIcon, RotateCcwIcon } from "lucide-vue-next";
import { orders, type Order } from "~/lib/orders";
import type { PlacedOrder } from "~/stores/checkout";

useSeoMeta({ title: "Your Orders — MeNow" });

const route = useRoute();
const router = useRouter();
const placedOrders = useLocalStorage<PlacedOrder[]>("menow-placed-orders", [], { initOnMounted: true });

const tab = computed<"orders" | "returns">(() =>
	route.query.tab === "returns" ? "returns" : "orders",
);

function setTab(t: "orders" | "returns") {
	router.replace({ query: { ...route.query, tab: t === "returns" ? "returns" : undefined } });
}

const placedAsOrders = computed<Order[]>(() =>
	placedOrders.value.map(order => ({
		id: order.id,
		placedAt: order.placedAt,
		status: "processing" as const,
		total: order.total,
		items: order.items.map(item => ({
			productId: item.productId,
			size: item.size,
			qty: item.qty,
			price: item.price,
		})),
	})),
);

const orderList = computed(() => [
	...placedAsOrders.value,
	...orders.filter(o => o.status !== "returned" && o.status !== "cancelled"),
]);
const placedOrderIds = computed(() => new Set(placedOrders.value.map(o => o.id)));
const returnList = computed<Order[]>(() => orders.filter(o => o.status === "returned" || o.status === "cancelled"));
</script>

<template>
	<div class="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-12">
		<div class="grid gap-8 lg:grid-cols-[224px_minmax(0,1fr)]">
			<AccountSidebar />
			<div class="min-w-0">
		<h1 class="font-heading text-2xl font-bold sm:text-3xl">Your Orders</h1>

		<!-- tabs -->
		<div class="mt-6 flex gap-1 rounded-full border border-border bg-card p-1 w-fit">
			<button
				type="button"
				class="flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-colors"
				:class="tab === 'orders' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'"
				@click="setTab('orders')"
			>
				<PackageIcon class="h-4 w-4" /> Orders
				<span class="text-xs opacity-70">({{ orderList.length }})</span>
			</button>
			<button
				type="button"
				class="flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-colors"
				:class="tab === 'returns' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'"
				@click="setTab('returns')"
			>
				<RotateCcwIcon class="h-4 w-4" /> Returns &amp; cancellations
				<span class="text-xs opacity-70">({{ returnList.length }})</span>
			</button>
		</div>

		<!-- orders -->
		<div v-if="tab === 'orders'" v-auto-animate class="mt-6 space-y-4">
			<OrderCard
				v-for="o in orderList"
				:key="o.id"
				:order="o"
				:detail-link="!placedOrderIds.has(o.id)"
			/>
			<div
				v-if="!orderList.length"
				class="flex flex-col items-center gap-3 rounded-3xl border border-dashed border-border bg-card/50 px-6 py-16 text-center"
			>
				<PackageIcon class="h-10 w-10 text-muted-foreground/50" />
				<p class="text-sm text-muted-foreground">No orders yet — your kicks are waiting.</p>
				<NuxtLink to="/products" class="text-sm font-medium text-primary hover:underline">
					Start shopping
				</NuxtLink>
			</div>
		</div>

		<!-- returns -->
		<div v-else v-auto-animate class="mt-6 space-y-4">
			<OrderCard v-for="o in returnList" :key="o.id" :order="o" />
			<div
				v-if="!returnList.length"
				class="flex flex-col items-center gap-3 rounded-3xl border border-dashed border-border bg-card/50 px-6 py-16 text-center"
			>
				<RotateCcwIcon class="h-10 w-10 text-muted-foreground/50" />
				<p class="text-sm text-muted-foreground">No returns or cancellations.</p>
			</div>
		</div>
			</div>
		</div>
	</div>
</template>
