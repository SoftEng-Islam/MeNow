<script setup lang="ts">
import { ShoppingBagIcon, TagIcon, XIcon } from "lucide-vue-next";
import { shoes, shoeById } from "~/lib/shoes";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

useSeoMeta({ title: "Shopping Cart — MeNow" });

const cart = useCartStore();
const catalog = useCatalogStore();
const toast = useToast();

const promoInput = ref("");
const promoError = ref("");
const appliedPromo = ref<string | null>(null);

// demo promo codes
const PROMOS: Record<string, number> = { WELCOME10: 0.1, MENOW15: 0.15 };

const discount = computed(() =>
	appliedPromo.value ? Math.round(cart.subtotal * (PROMOS[appliedPromo.value] ?? 0) * 100) / 100 : 0,
);

function applyPromo() {
	const code = promoInput.value.trim().toUpperCase();
	if (!code) return;
	if (PROMOS[code]) {
		appliedPromo.value = code;
		promoError.value = "";
		promoInput.value = "";
	} else {
		promoError.value = "Invalid or expired code";
	}
}

function checkout() {
	toast.add({
		title: "Checkout is a demo",
		description: `${cart.count} item${cart.count === 1 ? "" : "s"} · $${(cart.subtotal - discount.value).toFixed(2)} — payment isn't wired up yet.`,
	});
}

// recommendations: bestsellers not already in the cart
const recommendations = computed(() => {
	const inCart = new Set(cart.items.value.map(i => i.productId));
	return shoes.filter(s => !inCart.has(s.id)).slice(0, 10);
});

const recentlyViewed = computed(() =>
	catalog.recentlyViewed
		.map(id => shoeById(id))
		.filter((s): s is NonNullable<typeof s> => !!s && !cart.items.value.some(i => i.productId === s.id)),
);
</script>

<template>
	<div class="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:py-12">
		<div class="grid gap-8 lg:grid-cols-[224px_minmax(0,1fr)]">
			<AccountSidebar />
			<div class="min-w-0">
		<!-- header -->
		<div class="flex flex-wrap items-end justify-between gap-3">
			<div>
				<h1 class="font-heading text-2xl font-bold sm:text-3xl">Shopping Cart</h1>
				<p class="mt-1 text-sm text-muted-foreground">
					{{ cart.count }} {{ cart.count === 1 ? "item" : "items" }} reserved for 60 minutes
				</p>
			</div>
			<Button v-if="cart.count > 0" variant="ghost" size="sm" class="rounded-full text-muted-foreground" @click="cart.clear()">
				Clear cart
			</Button>
		</div>

		<!-- empty state -->
		<div
			v-if="cart.detailed.length === 0"
			class="mt-10 flex flex-col items-center gap-4 rounded-3xl border border-dashed border-border bg-card/50 px-6 py-20 text-center"
		>
			<div class="flex h-16 w-16 items-center justify-center rounded-full bg-primary/12">
				<ShoppingBagIcon class="h-7 w-7 text-primary" />
			</div>
			<p class="font-heading text-xl font-bold">Your cart is empty</p>
			<p class="max-w-sm text-sm text-muted-foreground">
				Looks like you haven't added any kicks yet. Find your sole mate.
			</p>
			<Button class="rounded-full" as-child>
				<NuxtLink to="/products">Start shopping</NuxtLink>
			</Button>
		</div>

		<template v-else>
			<div class="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px]">
				<!-- line items -->
				<div>
					<ul v-auto-animate class="space-y-3">
						<CartItemRow v-for="item in cart.detailed" :key="`${item.productId}-${item.size}-${item.colorway ?? ''}`" :item="item" />
					</ul>

					<!-- promo code -->
					<div class="mt-6 rounded-2xl border border-border bg-card p-4 sm:p-5">
						<p class="flex items-center gap-1.5 text-sm font-semibold">
							<TagIcon class="h-4 w-4 text-primary" /> Promotion code
						</p>
						<div v-if="appliedPromo" class="mt-3 flex items-center justify-between rounded-xl bg-primary/10 px-4 py-3">
							<span class="text-sm font-medium">{{ appliedPromo }} applied — {{ Math.round((PROMOS[appliedPromo] ?? 0) * 100) }}% off</span>
							<Button variant="ghost" size="icon" class="h-7 w-7" aria-label="Remove promo" @click="appliedPromo = null">
								<XIcon class="h-3.5 w-3.5" />
							</Button>
						</div>
						<form v-else class="mt-3 flex gap-2" @submit.prevent="applyPromo">
							<Input
								v-model="promoInput"
								placeholder="Enter code (try WELCOME10)"
								class="h-10 flex-1 rounded-full"
								:aria-invalid="!!promoError"
							/>
							<Button type="submit" variant="outline" class="h-10 rounded-full px-5">Apply</Button>
						</form>
						<p v-if="promoError" class="mt-2 text-xs text-destructive">{{ promoError }}</p>
					</div>
				</div>

				<!-- summary -->
				<div class="lg:sticky lg:top-24 lg:self-start">
					<CartOrderSummary :count="cart.count" :subtotal="cart.subtotal" :discount="discount" @checkout="checkout" />
				</div>
			</div>

			<!-- recommendations -->
			<div class="mt-16 space-y-12">
				<ProductShoeRail v-if="recentlyViewed.length" title="Pick up where you left off" :items="recentlyViewed" />
				<ProductShoeRail title="You may also like" :items="recommendations" />
			</div>
		</template>
			</div>
		</div>
	</div>
</template>
