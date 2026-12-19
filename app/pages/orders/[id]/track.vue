<script setup lang="ts">
import {
	ArrowLeftIcon,
	BadgeCheckIcon,
	MapPinIcon,
	PackageCheckIcon,
	PackageIcon,
	PackageOpenIcon,
	PackageSearchIcon,
	RotateCcwIcon,
	StarIcon,
	TruckIcon,
} from "lucide-vue-next";
import { orderDate, orderProduct, orders, type OrderStatus } from "~/lib/orders";
import { tintBgClasses, tintTextClasses } from "~/lib/shoes";
import type { Component } from "vue";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const route = useRoute();
const router = useRouter();
const toast = useToast();

const orderId = computed(() => String(route.params.id ?? ""));
const order = computed(() => orders.find(o => o.id === orderId.value));

useSeoMeta({ title: computed(() => `Tracking ${orderId.value} — MeNow`) });

const statusMeta: Record<OrderStatus, { label: string; icon: Component; class: string }> = {
	processing: { label: "Processing", icon: PackageIcon, class: "bg-primary/12 text-primary" },
	shipped: { label: "Shipped", icon: PackageOpenIcon, class: "bg-primary/12 text-primary" },
	"out-for-delivery": { label: "Out for delivery", icon: TruckIcon, class: "bg-chart-3/15 text-chart-3" },
	delivered: { label: "Delivered", icon: PackageCheckIcon, class: "bg-chart-3/15 text-chart-3" },
	returned: { label: "Returned", icon: RotateCcwIcon, class: "bg-warning/15 text-warning" },
	cancelled: { label: "Cancelled", icon: PackageSearchIcon, class: "bg-destructive/12 text-destructive" },
};

const meta = computed(() => order.value ? statusMeta[order.value.status] : null);

// mock per-package item id, e.g. NEGIC0002439090-3
function itemId(index: number) {
	const digits = String(2400000000 + orderId.value.replace(/\D/g, "").slice(-6) * 10 + index).slice(0, 10);
	return `NEGIC${digits}-${index + 1}`;
}

// delivered timestamp = placed + ~10 days for delivered orders
const deliveredAt = computed(() => {
	if (!order.value || order.value.status !== "delivered") return null;
	const d = new Date(order.value.placedAt);
	d.setDate(d.getDate() + 10);
	return d.toLocaleString(undefined, { weekday: "short", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
});

const statusLine = computed(() => {
	if (!order.value) return "";
	if (order.value.status === "delivered" && deliveredAt.value) return `Delivered on ${deliveredAt.value}`;
	if (order.value.status === "out-for-delivery") return "Out for delivery — arriving today";
	if (order.value.status === "shipped") return "Shipped — in transit";
	if (order.value.status === "processing") return "Being prepared at our warehouse";
	if (order.value.status === "returned") return order.value.returnReason ?? "Return processed";
	return "Cancelled";
});

const steps = [
	{ key: "placed", label: "Order placed" },
	{ key: "shipped", label: "Picked up by carrier" },
	{ key: "transit", label: "In transit" },
	{ key: "out", label: "Out for delivery" },
	{ key: "delivered", label: "Delivered" },
] as const;

const statusStepIndex: Record<OrderStatus, number> = {
	processing: 0,
	shipped: 2,
	"out-for-delivery": 3,
	delivered: 4,
	returned: -1,
	cancelled: -1,
};

function reviewSeller() {
	router.push(`/orders/${orderId.value}/review-seller`);
}

function reviewProduct(item: { productId: string }) {
	toast.add({ title: "Product review", description: "Redirecting you to write a review…" });
	router.push(`/e-commerce/${item.productId}`);
}
</script>

<template>
	<div class="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:py-12">
		<NuxtLink
			:to="`/orders/${orderId}`"
			class="mb-4 inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-primary"
		>
			<ArrowLeftIcon class="h-3.5 w-3.5" /> Back to order {{ orderId }}
		</NuxtLink>

		<h1 class="font-heading text-2xl font-bold sm:text-3xl">Tracking details</h1>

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

		<template v-else>
			<!-- carrier + status -->
			<Card class="mt-6">
				<CardContent class="flex flex-wrap items-center justify-between gap-3 p-5">
					<div>
						<p class="text-sm font-semibold">{{ order.carrier ?? "MeNow Logistics" }}</p>
						<p class="text-xs text-muted-foreground">Tracking {{ order.tracking ?? order.id }}</p>
					</div>
					<Badge variant="secondary" class="gap-1.5 rounded-full px-3 py-1" :class="meta!.class">
						<component :is="meta!.icon" class="h-3.5 w-3.5" />
						{{ meta!.label }}
					</Badge>
				</CardContent>
			</Card>

			<!-- packages -->
			<div v-for="(item, i) in order.items" :key="i" class="mt-4 space-y-4">
				<Card>
					<CardContent class="space-y-4 p-5">
						<div class="flex flex-wrap items-start justify-between gap-2">
							<div>
								<p class="text-xs text-muted-foreground">Item ID</p>
								<p class="font-mono text-sm font-semibold">{{ itemId(i) }}</p>
							</div>
							<div class="text-end">
								<p class="text-xs text-muted-foreground">Order date</p>
								<p class="text-sm font-medium">{{ orderDate(order.placedAt) }}</p>
							</div>
						</div>

						<!-- status line -->
						<div class="flex items-center gap-2 rounded-xl bg-primary/8 px-4 py-3">
							<PackageCheckIcon class="h-4 w-4 shrink-0 text-primary" />
							<p class="text-sm font-medium">{{ statusLine }}</p>
						</div>

						<!-- timeline -->
						<div v-if="statusStepIndex[order.status] >= 0" class="flex items-center pt-1">
							<template v-for="(step, si) in steps" :key="step.key">
								<div class="flex flex-1 flex-col items-center gap-1 text-center">
									<span
										class="size-2.5 rounded-full"
										:class="si <= statusStepIndex[order.status] ? 'bg-primary' : 'bg-border'"
									/>
									<span
										class="text-[10px] leading-tight"
										:class="si <= statusStepIndex[order.status] ? 'font-medium text-foreground' : 'text-muted-foreground'"
									>
										{{ step.label }}
									</span>
								</div>
								<div
									v-if="si < steps.length - 1"
									class="mx-1 mb-4 h-0.5 flex-1 rounded-full"
									:class="si < statusStepIndex[order.status] ? 'bg-primary' : 'bg-border'"
								/>
							</template>
						</div>

						<!-- actions -->
						<div class="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-border pt-3 text-xs">
							<NuxtLink
								v-if="order.status === 'delivered'"
								:to="`/orders/${orderId}/return`"
								class="flex items-center gap-1 font-medium text-primary hover:underline"
							>
								<RotateCcwIcon class="h-3.5 w-3.5" /> Got an issue with this item? Submit return
							</NuxtLink>
							<NuxtLink
								:to="`/orders/${orderId}`"
								class="font-medium text-primary hover:underline"
							>
								View order / invoice summary
							</NuxtLink>
						</div>
					</CardContent>
				</Card>

				<!-- delivery address -->
				<Card>
					<CardHeader>
						<CardTitle class="flex items-center gap-2 text-base">
							<MapPinIcon class="h-4 w-4 text-primary" /> Delivery address
							<Badge variant="secondary" class="text-[10px]">Home</Badge>
							<Badge variant="outline" class="gap-1 text-[10px]">
								<BadgeCheckIcon class="h-3 w-3 text-chart-3" /> Verified
							</Badge>
						</CardTitle>
					</CardHeader>
					<CardContent class="space-y-1 text-sm">
						<p class="font-medium">Islam Ahmed</p>
						<p class="text-muted-foreground">13, 178, حي 5 البنفسج بجوار مدرسه محمد نجيب والمخبز</p>
						<p class="text-muted-foreground">Badr City, Egypt</p>
						<p class="text-muted-foreground">+20-10-14847334</p>
					</CardContent>
				</Card>

				<!-- item summary -->
				<Card>
					<CardHeader>
						<CardTitle class="text-base">Item summary</CardTitle>
					</CardHeader>
					<CardContent>
						<div class="flex items-center gap-3">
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
								<NuxtLink
									:to="orderProduct(item) ? `/e-commerce/${item.productId}` : '#'"
									class="block truncate text-sm font-semibold hover:text-primary"
								>
									{{ orderProduct(item)?.name ?? item.productId }}
								</NuxtLink>
								<p class="text-xs text-muted-foreground">
									{{ item.size > 0 ? `Size EU ${item.size}` : "One size" }} · Qty {{ item.qty }} · ${{ item.price }}
								</p>
							</div>
						</div>
						<div class="mt-3 flex items-center justify-between border-t border-border pt-3">
							<span class="text-xs text-muted-foreground">Proof of delivery</span>
							<Button
								variant="link"
								size="sm"
								class="h-auto p-0 text-xs text-primary"
								@click="toast.add({ title: 'Proof of delivery', description: 'Signed by Islam Ahmed on delivery.' })"
							>
								View proof of delivery →
							</Button>
						</div>
					</CardContent>
				</Card>

				<!-- experience -->
				<Card>
					<CardHeader>
						<CardTitle class="flex items-center gap-2 text-base">
							<StarIcon class="h-4 w-4 text-warning" /> Let us know your experience
						</CardTitle>
					</CardHeader>
					<CardContent class="flex flex-wrap gap-2">
						<Button variant="outline" size="sm" class="rounded-full" @click="reviewSeller">
							Review seller
						</Button>
						<Button
							variant="outline"
							size="sm"
							class="rounded-full"
							@click="reviewProduct(item)"
						>
							Review product
						</Button>
					</CardContent>
				</Card>
			</div>
		</template>
	</div>
</template>
