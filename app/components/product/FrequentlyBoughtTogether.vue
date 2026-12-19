<script setup lang="ts">
import { CheckIcon, PackageIcon } from "lucide-vue-next";
import { productAddOns, type Colorway, type Shoe } from "~/lib/shoes";
import { tintBgClasses, tintTextClasses } from "~/lib/shoes";
import { Button } from "@/components/ui/button";

const props = defineProps<{
	shoe: Shoe;
	colorway: Colorway;
	size: number | null;
	bundleIds: string[];
}>();

const emit = defineEmits<{ "update:bundleIds": [string[]] }>();

const cart = useCartStore();
const notifications = useNotificationsStore();

const bundleTotal = computed(
	() => props.shoe.price + props.bundleIds.reduce((sum, id) => {
		const a = productAddOns.find(x => x.id === id);
		return sum + (a?.price ?? 0);
	}, 0),
);

function toggle(id: string) {
	emit("update:bundleIds", props.bundleIds.includes(id)
		? props.bundleIds.filter(b => b !== id)
		: [...props.bundleIds, id]);
}

function addBundle() {
	if (!props.size) {
		notifications.push({
			title: "Pick a size first",
			body: `Select an EU size for ${props.shoe.name} above, then add the bundle.`,
			href: "#size-matrix",
		});
		return;
	}
	cart.addItem(props.shoe.id, props.size, 1, props.colorway.code);
	for (const id of props.bundleIds) {
		const a = productAddOns.find(x => x.id === id);
		if (!a) continue;
		if (a.productId) cart.addItem(a.productId, a.size ?? 0, 1);
		else cart.addItem(a.id, 0, 1);
	}
	notifications.push({
		title: "Bundle added",
		body: `${props.shoe.name} + ${props.bundleIds.length} add-on${props.bundleIds.length > 1 ? "s" : ""} · $${bundleTotal.value}`,
		href: "/cart",
	});
	navigateTo("/cart");
}
</script>

<template>
	<section id="bundle" class="rounded-3xl border border-border bg-card p-5 sm:p-6">
		<div class="mb-4 flex items-center gap-2">
			<PackageIcon class="h-5 w-5 text-primary" />
			<h2 class="font-heading text-lg font-bold">Frequently Bought Together</h2>
		</div>

		<div v-auto-animate class="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
			<!-- current shoe (fixed) -->
			<div
				class="flex items-center gap-3 rounded-2xl border border-primary/40 bg-primary/5 p-3"
			>
				<div
					class="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl"
					:class="tintBgClasses[shoe.tint]"
				>
					<HomeShoeVisual :tint="shoe.tint" :image="colorway.images?.[0] ?? colorway.image ?? shoe.images[0] ?? shoe.image" :class="['h-12 w-12', tintTextClasses[shoe.tint]]" />
				</div>
				<div class="min-w-0">
					<p class="truncate text-sm font-semibold">{{ shoe.name }}</p>
					<p class="text-xs text-muted-foreground">{{ colorway.name }} · EU {{ size ?? "—" }}</p>
					<p class="mt-0.5 text-sm font-bold">${{ shoe.price }}</p>
				</div>
				<CheckIcon class="ml-auto h-4 w-4 shrink-0 text-primary" />
			</div>

			<!-- add-ons -->
			<button
				v-for="a in productAddOns"
				:key="a.id"
				type="button"
				class="flex items-center gap-3 rounded-2xl border p-3 text-left transition-colors"
				:class="bundleIds.includes(a.id) ? 'border-primary/50 bg-primary/5' : 'border-border hover:border-primary/40'"
				@click="toggle(a.id)"
			>
				<span
					class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
					:class="bundleIds.includes(a.id) ? 'bg-primary text-primary-foreground' : 'bg-secondary text-muted-foreground'"
				>
					<CheckIcon v-if="bundleIds.includes(a.id)" class="h-4 w-4" />
					<span v-else class="text-[10px] font-bold">ADD</span>
				</span>
				<span class="min-w-0">
					<span class="block truncate text-sm font-medium">{{ a.name }}</span>
					<span class="block truncate text-xs text-muted-foreground">{{ a.detail }}</span>
					<span class="text-sm font-bold">+${{ a.price }}</span>
				</span>
			</button>
		</div>

		<div class="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
			<p class="text-sm text-muted-foreground">
				Bundle total: <span class="text-lg font-bold text-foreground">${{ bundleTotal }}</span>
				<span class="text-xs">(save on separate shipping)</span>
			</p>
			<Button class="h-11 rounded-full px-8" @click="addBundle">
				Add Bundle to Cart — ${ bundleTotal }}
			</Button>
		</div>
	</section>
</template>
