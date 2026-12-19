<script setup lang="ts">
import { StarIcon } from "lucide-vue-next";
import {
	categoryLabel,
	stockForSize,
	tintBgClasses,
	tintTextClasses,
	type Shoe,
} from "~/lib/shoes";

const props = defineProps<{ product: Shoe }>();

const inStockSizes = computed(() =>
	props.product.sizes.filter(size => stockForSize(props.product, size).tone !== "out"),
);
</script>

<template>
	<article class="group flex flex-col gap-4 rounded-2xl border border-border bg-card p-3 shadow-xs transition-shadow hover:shadow-md sm:flex-row">
		<NuxtLink
			:to="`/e-commerce/${product.id}`"
			class="relative flex h-40 shrink-0 items-center justify-center overflow-hidden rounded-xl sm:h-36 sm:w-40"
			:class="tintBgClasses[product.tint]"
		>
			<span
				v-if="product.discount"
				class="absolute left-2 top-2 rounded-full bg-destructive px-2 py-0.5 text-[10px] font-bold text-destructive-foreground"
			>
				-{{ product.discount }}%
			</span>
			<HomeShoeVisual
				:tint="product.tint"
				:image="product.image"
				class="h-3/4 w-3/4 transition-transform duration-300 group-hover:scale-105"
				:class="tintTextClasses[product.tint]"
			/>
		</NuxtLink>

		<div class="flex min-w-0 flex-1 flex-col">
			<div class="flex flex-wrap items-start justify-between gap-2">
				<div class="min-w-0">
					<NuxtLink :to="`/e-commerce/${product.id}`">
						<h3 class="truncate font-heading text-base font-bold">{{ product.name }}</h3>
					</NuxtLink>
					<p class="mt-0.5 truncate text-xs text-muted-foreground">
						{{ product.brand }} · {{ categoryLabel(product.category) }} · {{ product.material }}
					</p>
				</div>
				<div class="text-right">
					<p class="text-lg font-bold">${{ product.price }}</p>
					<p v-if="product.compareAt" class="text-xs text-muted-foreground line-through">${{ product.compareAt }}</p>
				</div>
			</div>

			<div class="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
				<span class="inline-flex items-center gap-1">
					<StarIcon class="h-3 w-3 fill-warning text-warning" />
					{{ product.rating }} ({{ product.reviewCount.toLocaleString() }})
				</span>
				<span v-if="product.colour">{{ product.colour }}</span>
				<span>{{ product.fit }}</span>
				<span class="capitalize">{{ product.condition ?? "new" }}</span>
				<span v-if="product.shipsIn" class="capitalize">{{ product.shipsIn }} shipping</span>
			</div>

			<div class="mt-3 flex flex-wrap items-center gap-2">
				<div class="flex flex-wrap gap-1">
					<span
						v-for="size in product.sizes.slice(0, 8)"
						:key="size"
						class="rounded-md border px-2 py-1 text-[11px] font-medium"
						:class="stockForSize(product, size).tone === 'out' ? 'border-border text-muted-foreground/50 line-through' : 'border-border text-foreground'"
					>
						{{ size }}
					</span>
					<span v-if="product.sizes.length > 8" class="px-1 py-1 text-[11px] text-muted-foreground">
						+{{ product.sizes.length - 8 }}
					</span>
				</div>
				<p class="text-[11px] text-muted-foreground">
					{{ inStockSizes.length }} sizes in stock
				</p>
				<div class="ml-auto flex items-center gap-1">
					<HomeQuickAddButton :product="product" />
				</div>
			</div>
		</div>
	</article>
</template>
