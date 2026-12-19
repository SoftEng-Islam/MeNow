<script setup lang="ts">
import { LockIcon, TagIcon, TruckIcon } from "lucide-vue-next";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const props = defineProps<{
	count: number;
	subtotal: number;
	discount: number;
}>();

const emit = defineEmits<{ checkout: [] }>();

const FREE_SHIPPING_THRESHOLD = 100;
const SHIPPING_FEE = 9.95;

const shipping = computed(() =>
	props.subtotal - props.discount >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE,
);
const total = computed(() => props.subtotal - props.discount + shipping.value);
const toFreeShipping = computed(() =>
	Math.max(0, FREE_SHIPPING_THRESHOLD - (props.subtotal - props.discount)),
);
</script>

<template>
	<aside class="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6">
		<h2 class="font-heading text-lg font-bold">Order Summary</h2>

		<!-- free shipping progress -->
		<div class="mt-4">
			<p class="flex items-center gap-1.5 text-xs text-muted-foreground">
				<TruckIcon class="h-3.5 w-3.5" />
				<template v-if="shipping === 0">You've unlocked free express shipping</template>
				<template v-else>Add ${{ toFreeShipping.toFixed(2) }} for free shipping</template>
			</p>
			<div class="mt-2 h-1.5 overflow-hidden rounded-full bg-muted">
				<div
					class="h-full rounded-full bg-primary transition-all duration-500"
					:style="{ width: `${Math.min(100, ((props.subtotal - props.discount) / FREE_SHIPPING_THRESHOLD) * 100)}%` }"
				/>
			</div>
		</div>

		<Separator class="my-4" />

		<dl class="space-y-2.5 text-sm">
			<div class="flex justify-between">
				<dt class="text-muted-foreground">Subtotal ({{ count }} {{ count === 1 ? "item" : "items" }})</dt>
				<dd class="font-medium">${{ subtotal.toFixed(2) }}</dd>
			</div>
			<div v-if="discount > 0" class="flex justify-between text-chart-3">
				<dt>Promo discount</dt>
				<dd class="font-medium">-${{ discount.toFixed(2) }}</dd>
			</div>
			<div class="flex justify-between">
				<dt class="text-muted-foreground">Shipping</dt>
				<dd class="font-medium">
					<template v-if="shipping === 0">FREE</template>
					<template v-else>${{ shipping.toFixed(2) }}</template>
				</dd>
			</div>
			<div class="flex justify-between">
				<dt class="text-muted-foreground">Estimated tax</dt>
				<dd class="font-medium">Calculated at checkout</dd>
			</div>
		</dl>

		<Separator class="my-4" />

		<div class="flex items-baseline justify-between">
			<span class="font-heading text-base font-bold">Total</span>
			<span class="font-heading text-xl font-bold">${{ total.toFixed(2) }}</span>
		</div>
		<p class="mt-1 text-right text-[11px] text-muted-foreground">USD · duties &amp; taxes may apply</p>

		<Button class="mt-4 h-12 w-full rounded-full text-base font-semibold" @click="emit('checkout')">
			<LockIcon class="mr-2 h-4 w-4" /> Proceed to Checkout
		</Button>
		<p class="mt-3 flex items-center justify-center gap-1.5 text-center text-[11px] text-muted-foreground">
			<TagIcon class="h-3 w-3" /> Promo codes are applied in the payment step
		</p>
	</aside>
</template>
