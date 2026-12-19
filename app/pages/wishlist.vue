<script setup lang="ts">
import { HeartIcon, ShoppingBagIcon, Trash2Icon } from "lucide-vue-next";
import { shoeById } from "~/lib/shoes";
import { Button } from "@/components/ui/button";

useSeoMeta({ title: "My Wishlist — MeNow" });

const wishlist = useWishlistStore();
const cart = useCartStore();

const products = computed(() =>
	wishlist.ids
		.map(id => shoeById(id))
		.filter((s): s is NonNullable<typeof s> => !!s),
);

const totalValue = computed(() =>
	products.value.reduce((sum, p) => sum + p.price, 0),
);

function clearAll() {
	wishlist.ids = [];
}

function moveAllToCart() {
	for (const p of products.value) {
		// default to the middle EU size; user can adjust in cart
		const size = p.sizes[Math.floor(p.sizes.length / 2)] ?? p.sizes[0];
		cart.addItem(p.id, size, 1);
	}
}
</script>

<template>
	<div class="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:py-12">
		<div class="grid gap-8 lg:grid-cols-[224px_minmax(0,1fr)]">
			<AccountSidebar />
			<div class="min-w-0">
		<!-- header -->
		<div class="flex flex-wrap items-end justify-between gap-3">
			<div>
				<h1 class="font-heading text-2xl font-bold sm:text-3xl">My Wishlist</h1>
				<p class="mt-1 text-sm text-muted-foreground">
					{{ products.length }} saved {{ products.length === 1 ? "item" : "items" }}
					<template v-if="products.length">· ${{ totalValue.toFixed(2) }} total value</template>
				</p>
			</div>
			<div v-if="products.length" class="flex gap-2">
				<Button variant="outline" size="sm" class="rounded-full" @click="clearAll">
					<Trash2Icon class="mr-1.5 h-4 w-4" /> Clear all
				</Button>
				<Button size="sm" class="rounded-full" @click="moveAllToCart">
					<ShoppingBagIcon class="mr-1.5 h-4 w-4" /> Move all to bag
				</Button>
			</div>
		</div>

		<!-- empty state -->
		<div
			v-if="products.length === 0"
			class="mt-10 flex flex-col items-center gap-4 rounded-3xl border border-dashed border-border bg-card/50 px-6 py-20 text-center"
		>
			<div class="flex h-16 w-16 items-center justify-center rounded-full bg-primary/12">
				<HeartIcon class="h-7 w-7 text-primary" />
			</div>
			<p class="font-heading text-xl font-bold">Nothing saved yet</p>
			<p class="max-w-sm text-sm text-muted-foreground">
				Tap the heart on any product to save it here for later.
			</p>
			<Button class="rounded-full" as-child>
				<NuxtLink to="/products">Discover footwear</NuxtLink>
			</Button>
		</div>

		<!-- grid -->
		<div
			v-else
			v-auto-animate
			class="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4"
		>
			<WishlistCard v-for="p in products" :key="p.id" :product="p" />
		</div>
			</div>
		</div>
	</div>
</template>
