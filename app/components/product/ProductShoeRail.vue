<script setup lang="ts">
import { ChevronLeftIcon, ChevronRightIcon, StarIcon } from "lucide-vue-next";
import { tintBgClasses, tintTextClasses, type Shoe } from "~/lib/shoes";
import { Button } from "@/components/ui/button";

defineProps<{ title: string; items: Shoe[] }>();

const track = ref<HTMLElement | null>(null);

function scrollBy(dir: 1 | -1) {
	const el = track.value;
	if (!el) return;
	const card = el.querySelector<HTMLElement>("[data-card]");
	const step = card ? card.offsetWidth + 12 : 220;
	el.scrollBy({ left: dir * step * 2, behavior: "smooth" });
}
</script>

<template>
	<section>
		<div class="mb-4 flex items-center justify-between">
			<h3 class="font-heading text-lg font-bold">{{ title }}</h3>
			<div class="flex gap-1.5">
				<Button variant="outline" size="icon" class="h-8 w-8 rounded-full" aria-label="Scroll left" @click="scrollBy(-1)">
					<ChevronLeftIcon class="h-4 w-4" />
				</Button>
				<Button variant="outline" size="icon" class="h-8 w-8 rounded-full" aria-label="Scroll right" @click="scrollBy(1)">
					<ChevronRightIcon class="h-4 w-4" />
				</Button>
			</div>
		</div>

		<div
			ref="track"
			class="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
		>
			<article
				v-for="p in items"
				:key="p.id"
				data-card
				class="w-40 shrink-0 snap-start sm:w-44"
			>
				<NuxtLink
					:to="`/e-commerce/${p.id}`"
					class="group block rounded-2xl border border-border bg-card p-2.5 transition-shadow hover:shadow-md"
				>
					<div
						class="relative flex aspect-[4/3.4] items-center justify-center overflow-hidden rounded-xl"
						:class="tintBgClasses[p.tint]"
					>
						<span
							v-if="p.discount"
							class="absolute left-1.5 top-1.5 rounded-full bg-destructive px-1.5 py-0.5 text-[9px] font-bold text-destructive-foreground"
						>
							-{{ p.discount }}%
						</span>
						<HomeShoeVisual :tint="p.tint" :image="p.image" :class="['h-3/4 w-3/4 transition-transform group-hover:scale-105', tintTextClasses[p.tint]]" />
					</div>
					<div class="px-1 pt-2">
						<p class="truncate text-xs font-bold">{{ p.name }}</p>
						<p class="mt-0.5 flex items-center gap-1 text-[10px] text-muted-foreground">
							<StarIcon class="h-2.5 w-2.5 fill-warning text-warning" /> {{ p.rating }}
						</p>
						<p class="mt-0.5 text-sm font-bold">${{ p.price }}</p>
					</div>
				</NuxtLink>
			</article>
		</div>
	</section>
</template>
