<script setup lang="ts">
import { StarIcon } from "lucide-vue-next";
import { tintBgClasses, tintTextClasses, type Shoe } from "~/lib/shoes";

defineProps<{ products: Shoe[] }>();

</script>

<template>
	<div
		v-auto-animate
		class="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4"
	>
		<article
			v-for="p in products"
			:key="p.id"
			class="group flex flex-col rounded-3xl border border-border bg-card p-3 shadow-xs transition-shadow hover:shadow-md"
		>
			<div
				class="relative flex aspect-[4/3.4] items-center justify-center overflow-hidden rounded-2xl"
				:class="tintBgClasses[p.tint]"
			>
				<span
					v-if="p.discount"
					class="absolute left-2.5 top-2.5 rounded-full bg-destructive px-2 py-0.5 text-[10px] font-bold text-destructive-foreground"
				>
					-{{ p.discount }}%
				</span>
				<span
					v-else-if="p.tags.includes('new')"
					class="absolute left-2.5 top-2.5 rounded-full bg-primary px-2 py-0.5 text-[10px] font-bold text-primary-foreground"
				>
					NEW
				</span>
				<NuxtLink :to="`/e-commerce/${p.id}`" class="block h-3/4 w-3/4 transition-transform duration-300 group-hover:scale-105">
					<HomeShoeVisual :tint="p.tint" :image="p.image" :class="tintTextClasses[p.tint]" />
				</NuxtLink>
			</div>
			<div class="flex flex-1 flex-col px-1.5 pb-1 pt-3">
				<NuxtLink :to="`/e-commerce/${p.id}`">
					<h3 class="truncate text-sm font-bold">{{ p.name }}</h3>
					<p class="mt-0.5 truncate text-xs text-muted-foreground">
						{{ p.brand }} · {{ p.material }}
					</p>
				</NuxtLink>
				<div class="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
					<StarIcon class="h-3 w-3 fill-warning text-warning" />
					{{ p.rating }}
				</div>
				<div class="mt-auto flex items-end justify-between pt-3">
					<div>
						<span class="text-base font-bold">${{ p.price }}</span>
						<span
							v-if="p.compareAt"
							class="ml-1.5 text-xs text-muted-foreground line-through"
						>
							${{ p.compareAt }}
						</span>
					</div>
					<HomeQuickAddButton :product="p" />
				</div>
			</div>
		</article>
		<p
			v-if="products.length === 0"
			class="col-span-full py-16 text-center text-sm text-muted-foreground"
		>
			Nothing here yet — try another filter.
		</p>
	</div>
</template>
