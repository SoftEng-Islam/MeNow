<script setup lang="ts">
import {
	MinusIcon,
	PlusIcon,
	ShoppingCartIcon,
	ZapIcon,
	HeartIcon,
	FlagIcon,
	TruckIcon,
	RotateCcwIcon,
	ShieldCheckIcon,
	StoreIcon,
} from "lucide-vue-next";
import type { Colorway, Shoe } from "~/lib/shoes";
import { sellerSlug } from "~/lib/sellers";
import { Button } from "@/components/ui/button";

const props = defineProps<{
	shoe: Shoe;
	colorway: Colorway;
	size: number | null;
}>();

const sellerName = computed(() => props.shoe.seller ?? "MeNow Official");
const sellerHref = computed(() => `/e-commerce/seller/${sellerSlug(sellerName.value)}`);

const cart = useCartStore();
const wishlist = useWishlistStore();
const notifications = useNotificationsStore();

const qty = ref(1);
const sizeError = ref(false);
const added = ref(false);

const now = useNow({ interval: 30000 });
const cutoff = computed(() => {
	const end = new Date(now.value);
	end.setHours(23, 59, 59, 999);
	const diff = end.getTime() - now.value.getTime();
	const h = Math.floor(diff / 3600000);
	const m = Math.floor((diff % 3600000) / 60000);
	return h > 0 ? `${h}h ${m}m` : `${m}m`;
});

const eta = computed(() => {
	const fmt = (d: Date) => d.toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" });
	const a = new Date(now.value);
	const b = new Date(now.value);
	a.setDate(a.getDate() + 3);
	b.setDate(b.getDate() + 5);
	return `${fmt(a)} – ${fmt(b)}`;
});

const saved = computed(() => wishlist.has(props.shoe.id));

function addToCart(goToCart = false) {
	if (!props.size) {
		sizeError.value = true;
		setTimeout(() => (sizeError.value = false), 2600);
		return;
	}
	cart.addItem(props.shoe.id, props.size, qty.value, props.colorway.code);
	notifications.push({
		title: "Added to bag",
		body: `${props.shoe.name} · EU ${props.size} · ${props.colorway.name}`,
		href: "/cart",
	});
	if (goToCart) navigateTo("/cart");
	added.value = true;
	setTimeout(() => (added.value = false), 2000);
}

function report() {
	notifications.push({
		title: "Report received",
		body: `Thanks — we'll review ${props.shoe.name} within 24h.`,
		href: "/",
	});
}
</script>

<template>
	<aside class="space-y-4">
		<!-- fulfillment card -->
		<div class="rounded-2xl border border-border bg-card p-4 text-sm">
			<p class="flex items-center gap-2 font-semibold">
				<TruckIcon class="h-4 w-4 text-primary" /> FREE delivery
			</p>
			<p class="mt-1 text-muted-foreground">
				Arrives <span class="font-medium text-foreground">{{ eta }}</span>
				<span class="text-xs"> · order within {{ cutoff }} for same-day dispatch</span>
			</p>
			<p class="mt-2 flex items-center gap-2 text-muted-foreground">
				<RotateCcwIcon class="h-4 w-4 text-primary" /> Free 30-day exchanges
			</p>
			<p class="mt-1 flex items-center gap-2 text-muted-foreground">
				<ShieldCheckIcon class="h-4 w-4 text-primary" /> 2-year sole warranty
			</p>
			<p class="mt-3 flex items-center gap-2 border-t border-border pt-3 text-xs text-muted-foreground">
				<StoreIcon class="h-4 w-4" /> Sold by
				<NuxtLink :to="sellerHref" class="font-semibold text-foreground hover:text-primary hover:underline">
					{{ sellerName }}
				</NuxtLink>
				· Fulfilled by MeNow FC
			</p>
		</div>

		<!-- actions card -->
		<div class="rounded-2xl border border-border bg-card p-4">
			<p
				v-if="sizeError"
				class="mb-2 rounded-lg bg-destructive/10 px-3 py-2 text-xs font-medium text-destructive"
			>
				Please select a size first.
			</p>

			<div class="flex items-center gap-3">
				<div class="flex items-center rounded-full border border-border">
					<Button variant="ghost" size="icon" class="h-10 w-10 rounded-full" aria-label="Decrease quantity" @click="qty = Math.max(1, qty - 1)">
						<MinusIcon class="h-4 w-4" />
					</Button>
					<span class="w-8 text-center text-sm font-semibold">{{ qty }}</span>
					<Button variant="ghost" size="icon" class="h-10 w-10 rounded-full" aria-label="Increase quantity" @click="qty++">
						<PlusIcon class="h-4 w-4" />
					</Button>
				</div>
				<span class="text-xs text-muted-foreground">{{ shoe.fit }}</span>
			</div>

			<div class="mt-3 grid gap-2">
				<Button
					class="h-11 w-full rounded-full"
					:class="added ? 'bg-primary/90' : ''"
					@click="addToCart(false)"
				>
					<ShoppingCartIcon class="mr-2 h-4 w-4" />
					{{ added ? "Added ✓" : "Add to Cart" }}
				</Button>
				<Button variant="secondary" class="h-11 w-full rounded-full" @click="addToCart(true)">
					<ZapIcon class="mr-2 h-4 w-4 text-warning" /> Buy Now
				</Button>
				<div class="grid grid-cols-2 gap-2">
					<Button
						variant="outline"
						class="h-10 rounded-full"
						@click="wishlist.toggle(shoe.id)"
					>
						<HeartIcon class="mr-1.5 h-4 w-4" :class="saved ? 'fill-destructive text-destructive' : ''" />
						{{ saved ? "Saved" : "Wishlist" }}
					</Button>
					<Button variant="outline" class="h-10 rounded-full text-muted-foreground" @click="report">
						<FlagIcon class="mr-1.5 h-4 w-4" /> Report
					</Button>
				</div>
			</div>
		</div>
	</aside>

	<!-- mobile sticky action bar -->
	<div class="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-card/95 px-4 py-3 backdrop-blur lg:hidden">
		<div class="mx-auto flex max-w-7xl items-center gap-3">
			<div class="min-w-0">
				<p class="truncate text-sm font-bold">${{ shoe.price }}</p>
				<p class="truncate text-[11px] text-muted-foreground">
					{{ size ? `EU ${size} selected` : "Select a size" }}
				</p>
			</div>
			<Button class="ml-auto h-11 flex-1 rounded-full sm:max-w-56" @click="addToCart(false)">
				Add to Cart
			</Button>
		</div>
	</div>
</template>
