<script setup lang="ts">
import { ArrowRightIcon, FootprintsIcon, DumbbellIcon, PlaneIcon, MoonIcon } from "lucide-vue-next";
import { collections, shoeById, tintBgClasses, tintTextClasses } from "~/lib/shoes";

const iconFor: Record<string, unknown> = {
	commute: FootprintsIcon,
	gym: DumbbellIcon,
	travel: PlaneIcon,
	evening: MoonIcon,
};


function preview(collectionSlug: string) {
	const col = collections.find(c => c.slug === collectionSlug);
	if (!col) return [];
	return col.items.map(id => shoeById(id)).filter(Boolean).slice(0, 3);
}
</script>

<template>
	<section class="border-b border-border bg-secondary/40 py-14">
		<div class="mx-auto max-w-7xl px-4 sm:px-6">
			<div class="mb-8">
				<p class="text-xs font-semibold uppercase tracking-widest text-primary">
					Style by occasion
				</p>
				<h2 class="mt-1 font-heading text-2xl font-bold tracking-tight sm:text-3xl">
					The lookbook
				</h2>
			</div>

			<div
				v-auto-animate
				class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
			>
				<NuxtLink
					v-for="c in collections"
					:key="c.slug"
					:to="`/products?collection=${c.slug}`"
					class="group relative flex min-h-64 flex-col justify-between overflow-hidden rounded-3xl border border-border bg-card p-5 shadow-xs transition-all hover:-translate-y-1 hover:shadow-lg"
				>
					<!-- header -->
					<div class="flex items-start justify-between">
						<span
							class="flex h-10 w-10 items-center justify-center rounded-xl"
							:class="tintBgClasses[c.tint]"
						>
							<component :is="iconFor[c.slug]" class="h-5 w-5" :class="tintTextClasses[c.tint]" />
						</span>
						<ArrowRightIcon
							class="h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary"
						/>
					</div>

					<!-- shoe previews -->
					<div class="my-4 flex items-end justify-center gap-1">
						<div
							v-for="(s, i) in preview(c.slug)"
							:key="s?.id"
							class="h-16 w-16 rounded-xl p-1 transition-transform group-hover:scale-105"
							:class="[tintBgClasses[s!.tint], i === 1 ? 'h-20 w-20 -translate-y-2' : '']"
						>
							<HomeShoeVisual :tint="s!.tint" :image="s!.image" :class="tintTextClasses[s!.tint]" />
						</div>
					</div>

					<!-- footer -->
					<div>
						<h3 class="font-heading text-lg font-bold">{{ c.title }}</h3>
						<p class="text-xs text-muted-foreground">{{ c.blurb }}</p>
					</div>
				</NuxtLink>
			</div>
		</div>
	</section>
</template>
