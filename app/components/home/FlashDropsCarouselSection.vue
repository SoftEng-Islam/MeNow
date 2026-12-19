<script setup lang="ts">
import { ChevronLeftIcon, ChevronRightIcon, StarIcon } from "lucide-vue-next";
import { shoes, tintBgClasses, tintTextClasses } from "~/lib/shoes";
import { Button } from "@/components/ui/button";

const track = ref<HTMLElement | null>(null);

const drops = computed(() => shoes.filter(s => s.discount).slice(0, 4));

function scrollBy(dir: 1 | -1) {
	const el = track.value;
	if (!el) return;
	const card = el.querySelector<HTMLElement>("[data-card]");
	const step = card ? card.offsetWidth + 16 : 280;
	el.scrollBy({ left: dir * step * 2, behavior: "smooth" });
}

</script>

<template>
	<section class="border-b border-border bg-background py-14">
		<div class="mx-auto max-w-7xl px-4 sm:px-6">
			<!-- heading row -->
			<div class="mb-8 flex items-end justify-between gap-4">
				<div>
					<p class="text-xs font-semibold uppercase tracking-widest text-primary">
						Flash drops
					</p>
					<h2 class="mt-1 font-heading text-2xl font-bold tracking-tight sm:text-3xl">
						Today's deals, gone by midnight
					</h2>
				</div>
				<div class="hidden items-center gap-2 sm:flex">
					<Button
						variant="outline"
						size="icon"
						class="h-10 w-10 rounded-full"
						aria-label="Scroll left"
						@click="scrollBy(-1)"
					>
						<ChevronLeftIcon class="h-5 w-5" />
					</Button>
					<Button
						variant="outline"
						size="icon"
						class="h-10 w-10 rounded-full"
						aria-label="Scroll right"
						@click="scrollBy(1)"
					>
						<ChevronRightIcon class="h-5 w-5" />
					</Button>
				</div>
			</div>

			<!-- carousel track -->
			<div class="relative">
				<div
					ref="track"
					v-auto-animate
					class="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
				>
					<article
						v-for="p in drops"
						:key="p.id"
						data-card
						class="w-[78%] shrink-0 snap-start sm:w-[46%] lg:w-[23%]"
					>
						<div
							class="group relative flex h-full flex-col rounded-3xl border border-border bg-card p-3 shadow-xs transition-shadow hover:shadow-md"
						>
							<!-- tinted media frame -->
							<div
								class="relative flex aspect-[4/3.4] items-center justify-center overflow-hidden rounded-2xl"
								:class="tintBgClasses[p.tint]"
							>
								<!-- discount chip -->
								<span
									class="absolute left-3 top-3 rounded-full bg-destructive px-2.5 py-1 text-[11px] font-bold text-destructive-foreground shadow-sm"
								>
									-{{ p.discount }}%
								</span>
								<NuxtLink :to="`/e-commerce/${p.id}`" class="block h-3/4 w-3/4 transition-transform duration-300 group-hover:scale-105">
									<HomeShoeVisual :tint="p.tint" :image="p.image" :class="tintTextClasses[p.tint]" />
								</NuxtLink>
							</div>

							<!-- info -->
							<div class="flex flex-1 flex-col px-1.5 pb-1 pt-3">
								<NuxtLink :to="`/e-commerce/${p.id}`">
									<h3 class="truncate text-sm font-bold">{{ p.name }}</h3>
									<p class="mt-0.5 truncate text-xs text-muted-foreground">
										{{ p.brand }} · {{ p.fit }}
									</p>
								</NuxtLink>
								<div class="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
									<StarIcon class="h-3 w-3 fill-warning text-warning" />
									{{ p.rating }} ({{ p.reviewCount.toLocaleString() }})
								</div>
								<div class="mt-auto flex items-end justify-between pt-3">
									<div>
										<span class="text-base font-bold">${{ p.price }}</span>
										<span class="ml-1.5 text-xs text-muted-foreground line-through">
											${{ p.compareAt }}
										</span>
									</div>
									<HomeQuickAddButton :product="p" />
								</div>
							</div>
						</div>
					</article>
				</div>

				<!-- overlapping circular arrows (desktop) -->
				<div class="pointer-events-none absolute -bottom-5 left-1/2 hidden -translate-x-1/2 items-center gap-3 lg:flex">
					<Button
						variant="outline"
						size="icon"
						class="pointer-events-auto h-11 w-11 rounded-full border-border bg-card shadow-md"
						aria-label="Scroll left"
						@click="scrollBy(-1)"
					>
						<ChevronLeftIcon class="h-5 w-5" />
					</Button>
					<Button
						variant="outline"
						size="icon"
						class="pointer-events-auto h-11 w-11 rounded-full border-border bg-card shadow-md"
						aria-label="Scroll right"
						@click="scrollBy(1)"
					>
						<ChevronRightIcon class="h-5 w-5" />
					</Button>
				</div>
			</div>
		</div>
	</section>
</template>
