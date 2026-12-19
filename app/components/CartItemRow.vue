<script setup lang="ts">
import { HeartIcon, MinusIcon, PlusIcon, Trash2Icon } from "lucide-vue-next";
import { tintBgClasses, tintTextClasses } from "~/lib/shoes";
import type { CartLineItem } from "~/stores/cart";
import { Button } from "@/components/ui/button";

const props = defineProps<{ item: CartLineItem }>();

const cart = useCartStore();
const wishlist = useWishlistStore();

const lineTotal = computed(() => props.item.product.price * props.item.qty);
const saved = computed(() => wishlist.has(props.item.productId));

function updateQty(qty: number) {
	cart.updateQty(props.item.productId, props.item.size, qty);
}
</script>

<template>
	<li
		class="flex gap-4 rounded-2xl border border-border bg-card p-4 sm:gap-5 sm:p-5"
	>
		<!-- image -->
		<NuxtLink
			:to="`/e-commerce/${item.productId}`"
			class="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-xl sm:h-28 sm:w-28"
			:class="tintBgClasses[item.product.tint]"
		>
			<HomeShoeVisual
				:tint="item.product.tint"
				:image="item.product.image"
				:class="['h-16 w-16 sm:h-20 sm:w-20', tintTextClasses[item.product.tint]]"
			/>
		</NuxtLink>

		<!-- details -->
		<div class="flex min-w-0 flex-1 flex-col">
			<div class="flex items-start justify-between gap-3">
				<div class="min-w-0">
					<NuxtLink
						:to="`/e-commerce/${item.productId}`"
						class="font-heading text-sm font-semibold leading-snug transition-colors hover:text-primary sm:text-base"
					>
						{{ item.product.name }}
					</NuxtLink>
					<p class="mt-0.5 text-xs text-muted-foreground">
						{{ item.kind === "addon" ? item.product.material : `${item.product.brand} · ${item.product.material}` }}
					</p>
					<p class="text-xs text-muted-foreground">
						<template v-if="item.kind === 'shoe'">
							Size EU {{ item.size }}<template v-if="item.colorway"> · {{ item.colorway }}</template>
							<template v-if="item.product.fit !== 'One size'"> · {{ item.product.fit }}</template>
						</template>
						<template v-else>One size · Add-on</template>
					</p>
					<p class="mt-1 text-xs font-medium text-chart-3">In Stock</p>
				</div>
				<p class="shrink-0 text-sm font-semibold sm:text-base">${{ item.product.price }}</p>
			</div>

			<!-- actions -->
			<div class="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 pt-3">
				<div class="flex items-center rounded-full border border-border">
					<Button
						variant="ghost"
						size="icon"
						class="h-8 w-8 rounded-full"
						aria-label="Decrease quantity"
						@click="updateQty(item.qty - 1)"
					>
						<MinusIcon class="h-3.5 w-3.5" />
					</Button>
					<span class="w-8 text-center text-sm font-medium">{{ item.qty }}</span>
					<Button
						variant="ghost"
						size="icon"
						class="h-8 w-8 rounded-full"
						aria-label="Increase quantity"
						@click="updateQty(item.qty + 1)"
					>
						<PlusIcon class="h-3.5 w-3.5" />
					</Button>
				</div>

				<Button
					variant="ghost"
					size="sm"
					class="h-8 rounded-full px-3 text-xs"
					@click="wishlist.toggle(item.productId)"
				>
					<HeartIcon class="mr-1.5 h-3.5 w-3.5" :class="saved && 'fill-destructive text-destructive'" />
					{{ saved ? "Saved" : "Save for later" }}
				</Button>

				<Button
					variant="ghost"
					size="icon"
					class="ml-auto h-8 w-8 text-muted-foreground hover:text-destructive"
					aria-label="Remove item"
					@click="cart.removeItem(item.productId, item.size)"
				>
					<Trash2Icon class="h-4 w-4" />
				</Button>
			</div>
		</div>

		<!-- line total (desktop) -->
		<div class="hidden shrink-0 text-right sm:block">
			<p class="text-xs text-muted-foreground">Total</p>
			<p class="font-heading text-base font-bold">${{ lineTotal }}</p>
		</div>
	</li>
</template>
