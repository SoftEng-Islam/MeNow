<script setup lang="ts">
import { brands } from "~/lib/shoes";
import { ArrowUpRightIcon } from "lucide-vue-next";
</script>

<template>
	<section class="border-b border-border bg-background py-12">
		<div class="mx-auto max-w-7xl px-4 sm:px-6">
			<div class="mb-8 text-center">
				<p class="text-xs font-semibold uppercase tracking-widest text-primary">
					Curated labels
				</p>
				<h2 class="mt-1 font-heading text-2xl font-bold tracking-tight sm:text-3xl">
					Brands we trust
				</h2>
			</div>

			<div
				v-auto-animate
				class="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6"
			>
				<NuxtLink
					v-for="b in brands"
					:key="b.slug"
					:to="`/products?brand=${b.slug}`"
					class="group rounded-2xl border border-border bg-card p-5 text-center transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
				>
					<p class="font-heading text-base font-bold tracking-tight">
						{{ b.name }}
					</p>
					<p class="mt-1 text-xs text-muted-foreground">{{ b.label }}</p>
					<span
						class="mt-3 inline-flex items-center gap-1 text-xs font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100"
					>
						Shop <ArrowUpRightIcon class="h-3 w-3" />
					</span>
				</NuxtLink>
			</div>
		</div>
	</section>
</template>
