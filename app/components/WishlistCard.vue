<script setup lang="ts">
import { HeartIcon, StarIcon } from "lucide-vue-next";
import { tintBgClasses, tintTextClasses, type Shoe } from "~/lib/shoes";
import { Button } from "@/components/ui/button";

defineProps<{ product: Shoe }>();

const wishlist = useWishlistStore();
</script>

<template>
	<article
		class="group flex flex-col rounded-3xl border border-border bg-card p-3 shadow-xs transition-shadow hover:shadow-md"
	>
		<div
			class="relative flex aspect-[4/3.4] items-center justify-center overflow-hidden rounded-2xl"
			:class="tintBgClasses[product.tint]"
		>
			<span
				v-if="product.discount"
				class="absolute left-2.5 top-2.5 z-10 rounded-full bg-destructive px-2 py-0.5 text-[10px] font-bold text-destructive-foreground"
			>
				-{{ product.discount }}%
			</span>
			<span
				v-else-if="product.tags.includes('new')"
				class="absolute left-2.5 top-2.5 z-10 rounded-full bg-primary px-2 py-0.5 text-[10px] font-bold text-primary-foreground"
			>
				NEW
			</span>
			<NuxtLink
				:to="`/e-commerce/${product.id}`"
				class="block h-3/4 w-3/4 transition-transform duration-300 group-hover:scale-105"
			>
				<HomeShoeVisual :tint="product.tint" :image="product.image" :class="tintTextClasses[product.tint]" />
			</NuxtLink>
			<Button
				variant="secondary"
				size="icon"
				class="absolute right-2.5 top-2.5 z-10 h-9 w-9 rounded-full shadow-md"
				aria-label="Remove from wishlist"
				@click="wishlist.toggle(product.id)"
			>
				<HeartIcon class="h-4 w-4 fill-destructive text-destructive" />
			</Button>
		</div>

		<div class="flex flex-1 flex-col px-1.5 pb-1 pt-3">
			<NuxtLink :to="`/e-commerce/${product.id}`">
				<h3 class="truncate text-sm font-bold">{{ product.name }}</h3>
				<p class="mt-0.5 truncate text-xs text-muted-foreground">
					{{ product.brand }} · {{ product.material }}
				</p>
			</NuxtLink>
			<div class="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
				<StarIcon class="h-3 w-3 fill-warning text-warning" />
				{{ product.rating }}
				<span class="text-muted-foreground/60">({{ product.reviewCount.toLocaleString() }})</span>
			</div>
			<div class="mt-auto flex items-end justify-between pt-3">
				<div>
					<span class="text-base font-bold">${{ product.price }}</span>
					<span
						v-if="product.compareAt"
						class="ml-1.5 text-xs text-muted-foreground line-through"
					>
						${{ product.compareAt }}
					</span>
				</div>
				<HomeQuickAddButton :product="product" />
			</div>
		</div>
	</article>
</template>
