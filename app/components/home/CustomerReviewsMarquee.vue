<script setup lang="ts">
import { StarIcon, BadgeCheckIcon } from "lucide-vue-next";
import { reviews, tintBgClasses, tintTextClasses } from "~/lib/shoes";

</script>

<template>
	<section class="border-b border-border bg-secondary/40 py-14 overflow-hidden">
		<div class="mx-auto max-w-7xl px-4 sm:px-6">
			<div class="mb-8 flex flex-wrap items-end justify-between gap-4">
				<div>
					<p class="text-xs font-semibold uppercase tracking-widest text-primary">
						Worn & reviewed
					</p>
					<h2 class="mt-1 font-heading text-2xl font-bold tracking-tight sm:text-3xl">
						What buyers say
					</h2>
				</div>
				<!-- rating summary -->
				<div class="flex items-center gap-4 rounded-2xl border border-border bg-card px-5 py-3 shadow-xs">
					<p class="font-heading text-3xl font-bold">4.7</p>
					<div>
						<div class="flex gap-0.5">
							<StarIcon
								v-for="i in 5"
								:key="i"
								class="h-4 w-4"
								:class="i <= 4 ? 'fill-warning text-warning' : 'fill-warning/40 text-warning/40'"
							/>
						</div>
						<p class="mt-0.5 text-xs text-muted-foreground">18,204 verified reviews</p>
					</div>
				</div>
			</div>
		</div>

		<!-- marquee rows -->
		<div class="space-y-4">
			<div class="overflow-hidden">
				<div class="animate-[marquee_40s_linear_infinite] flex w-max gap-4 pr-4 hover:[animation-play-state:paused]">
					<article
						v-for="r in [...reviews, ...reviews]"
						:key="r.id + r.name"
						class="w-80 shrink-0 rounded-2xl border border-border bg-card p-5 shadow-xs"
					>
						<div class="flex items-center gap-2">
							<span
								class="flex h-9 w-9 items-center justify-center rounded-full font-heading text-sm font-bold"
								:class="[tintBgClasses[r.tint], tintTextClasses[r.tint]]"
							>
								{{ r.name.charAt(0) }}
							</span>
							<div class="min-w-0">
								<p class="truncate text-sm font-semibold">{{ r.name }}</p>
								<p class="flex items-center gap-1 text-[11px] text-muted-foreground">
									<BadgeCheckIcon class="h-3 w-3 text-chart-3" /> Verified buyer
								</p>
							</div>
							<div class="ml-auto flex gap-0.5">
								<StarIcon
									v-for="i in r.rating"
									:key="i"
									class="h-3 w-3 fill-warning text-warning"
								/>
							</div>
						</div>
						<p class="mt-3 text-sm font-semibold">{{ r.title }}</p>
						<p class="mt-1 line-clamp-3 text-sm text-muted-foreground">{{ r.body }}</p>
						<p class="mt-3 text-[11px] text-muted-foreground/80">{{ r.product }} · {{ r.sizeNote }}</p>
					</article>
				</div>
			</div>
		</div>
	</section>
</template>

<style scoped>
@keyframes marquee {
	from {
		transform: translateX(0);
	}
	to {
		transform: translateX(-50%);
	}
}
</style>
