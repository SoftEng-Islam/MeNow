<script setup lang="ts">
import { ArrowRightIcon, Maximize2Icon, MinusIcon, PlusIcon, Trash2Icon, ShoppingBagIcon, XIcon } from "lucide-vue-next";
import { tintBgClasses, tintTextClasses } from "~/lib/shoes";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const open = useCartDrawer();
const cart = useCartStore();

function goFullPage() {
	open.open = false;
	navigateTo("/cart");
}
</script>

<template>
	<USlideover
		v-model:open="open.open"
		side="right"
		:close="false"
	>
		<template #header="{ close }">
			<div class="flex items-start justify-between gap-3">
				<div>
					<p class="font-heading text-lg font-bold">Your bag ({{ cart.count }})</p>
					<p class="mt-0.5 text-xs text-muted-foreground">
						Items reserved for 60 minutes at checkout.
					</p>
				</div>
				<div class="flex shrink-0 items-center gap-1">
					<Button
						variant="ghost"
						size="icon"
						class="h-8 w-8 rounded-full"
						aria-label="Open cart as full page"
						title="Open full cart page"
						@click="goFullPage"
					>
						<Maximize2Icon class="h-4 w-4" />
					</Button>
					<Button
						variant="ghost"
						size="icon"
						class="h-8 w-8 rounded-full"
						aria-label="Close cart"
						@click="close"
					>
						<XIcon class="h-4 w-4" />
					</Button>
				</div>
			</div>
		</template>

		<template #body>
			<div v-auto-animate class="px-5 py-4">
				<div
					v-if="cart.detailed.length === 0"
					class="flex h-full flex-col items-center justify-center gap-3 py-16 text-center"
				>
					<ShoppingBagIcon class="h-10 w-10 text-muted-foreground/50" />
					<p class="text-sm text-muted-foreground">
						Your bag is empty. Find your sole mate.
					</p>
					<Button variant="outline" size="sm" rounded="full" @click="open.open = false">
						Keep browsing
					</Button>
				</div>

				<ul v-else class="space-y-4">
					<li
						v-for="item in cart.detailed"
						:key="`${item.productId}-${item.size}`"
						class="flex gap-3"
					>
						<div
							class="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl"
							:class="tintBgClasses[item.product.tint]"
						>
							<HomeShoeVisual
								:tint="item.product.tint"
								:image="item.product.image"
								:class="['h-14 w-14', tintTextClasses[item.product.tint]]"
							/>
						</div>
						<div class="min-w-0 flex-1">
							<p class="truncate text-sm font-medium">
								{{ item.product.name }}
							</p>
							<p class="text-xs text-muted-foreground">
								{{ item.kind === "addon" ? item.product.material : `${item.product.brand} · EU ${item.size}` }}
								<template v-if="item.colorway"> · {{ item.colorway }}</template>
							</p>
							<div class="mt-2 flex items-center gap-2">
								<div class="flex items-center rounded-full border border-border">
									<Button
										variant="ghost"
										size="icon"
										class="h-6 w-6 rounded-full"
										@click="cart.updateQty(item.productId, item.size, item.qty - 1)"
									>
										<MinusIcon class="h-3 w-3" />
									</Button>
									<span class="w-6 text-center text-xs font-medium">{{ item.qty }}</span>
									<Button
										variant="ghost"
										size="icon"
										class="h-6 w-6 rounded-full"
										@click="cart.updateQty(item.productId, item.size, item.qty + 1)"
									>
										<PlusIcon class="h-3 w-3" />
									</Button>
								</div>
								<span class="ml-auto text-sm font-semibold">
									${{ item.product.price * item.qty }}
								</span>
							</div>
						</div>
						<Button
							variant="ghost"
							size="icon"
							class="h-8 w-8 self-start text-muted-foreground hover:text-destructive"
							aria-label="Remove item"
							@click="cart.removeItem(item.productId, item.size)"
						>
							<Trash2Icon class="h-4 w-4" />
						</Button>
					</li>
				</ul>
			</div>
		</template>

		<template v-if="cart.detailed.length > 0" #footer>
			<div class="space-y-3 px-5 py-4">
				<div class="flex items-center justify-between text-sm">
					<span class="text-muted-foreground">Subtotal</span>
					<span class="font-semibold">${{ cart.subtotal }}</span>
				</div>
				<Separator />
				<NuxtLink
					to="/cart"
					class="flex items-center justify-center gap-1.5 text-sm font-medium text-primary transition-colors hover:underline"
					@click="open.open = false"
				>
					View full cart <ArrowRightIcon class="h-4 w-4" />
				</NuxtLink>
				<div class="flex gap-2">
					<Button variant="outline" class="flex-1 rounded-full" @click="open.open = false">
						Continue shopping
					</Button>
					<Button class="flex-1 rounded-full" as-child @click="open.open = false">
						<NuxtLink to="/cart">Checkout</NuxtLink>
					</Button>
				</div>
			</div>
		</template>
	</USlideover>
</template>
