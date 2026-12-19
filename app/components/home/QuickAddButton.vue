<script setup lang="ts">
import { PlusIcon, CheckIcon } from "lucide-vue-next";
import type { Shoe } from "~/lib/shoes";
import { Button } from "@/components/ui/button";
import {
	Popover,
	PopoverContent,
	PopoverTrigger,
} from "@/components/ui/popover";

const props = defineProps<{ product: Shoe }>();

const cart = useCartStore();
const wishlist = useWishlistStore();
const notifications = useNotificationsStore();

const open = ref(false);
const picked = ref<number | null>(null);
const justAdded = ref(false);

function quickAdd(size: number) {
	cart.addItem(props.product.id, size);
	picked.value = size;
	open.value = false;
	justAdded.value = true;
	notifications.push({
		title: "Added to bag",
		body: `${props.product.name} · EU ${size}`,
		href: "/cart",
	});
	setTimeout(() => (justAdded.value = false), 1500);
}
</script>

<template>
	<div class="flex items-center gap-2">
		<!-- size selector popover -->
		<Popover v-model:open="open">
			<PopoverTrigger as-child>
				<Button
					size="icon"
					class="h-9 w-9 rounded-full bg-primary text-primary-foreground shadow-md hover:bg-primary/90"
					:aria-label="`Quick add ${product.name}`"
				>
					<CheckIcon v-if="justAdded" class="h-4 w-4" />
					<PlusIcon v-else class="h-4 w-4" />
				</Button>
			</PopoverTrigger>
			<PopoverContent side="top" align="end" class="w-56 p-3">
				<p class="mb-2 text-xs font-semibold text-muted-foreground">
					Select size — {{ product.name }}
				</p>
				<div class="grid grid-cols-4 gap-1.5">
					<button
						v-for="s in product.sizes"
						:key="s"
						class="rounded-lg border border-border px-2 py-1.5 text-xs font-medium transition-colors hover:border-primary hover:bg-primary/10"
						:class="picked === s ? 'border-primary bg-primary/15 text-primary' : 'bg-card'"
						@click="quickAdd(s)"
					>
						{{ s }}
					</button>
				</div>
				<p class="mt-2 text-[11px] text-muted-foreground">
					EU sizing · {{ product.fit }}
				</p>
			</PopoverContent>
		</Popover>

		<!-- wishlist toggle -->
		<Button
			size="icon"
			variant="ghost"
			class="h-9 w-9 rounded-full"
			:aria-label="wishlist.has(product.id) ? 'Remove from wishlist' : 'Add to wishlist'"
			@click="wishlist.toggle(product.id)"
		>
			<svg
				viewBox="0 0 24 24"
				class="h-4 w-4"
				:class="wishlist.has(product.id) ? 'fill-destructive text-destructive' : 'text-muted-foreground'"
				fill="none"
				stroke="currentColor"
				stroke-width="2"
			>
				<path
					d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"
				/>
			</svg>
		</Button>
	</div>
</template>
