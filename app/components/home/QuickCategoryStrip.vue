<script setup lang="ts">
import { categories } from "~/lib/shoes";

const items = computed(() =>
	categories.map(c => ({
		...c,
		count: 0,
		to: `/category/${c.slug}`,
	})),
);
</script>

<template>
	<section class="border-b border-border bg-background">
		<div class="mx-auto max-w-7xl px-4 py-5 sm:px-6">
			<div
				v-auto-animate
				class="flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
			>
				<NuxtLink
					v-for="c in items"
					:key="c.slug"
					:to="c.to"
					class="group flex shrink-0 items-center gap-2.5 rounded-full border border-border bg-card px-4 py-2.5 text-sm font-medium transition-colors hover:border-primary/40 hover:bg-primary/5"
				>
					<span
						class="flex h-7 w-7 items-center justify-center rounded-full bg-primary/10 text-primary transition-transform group-hover:scale-110"
					>
						<UIcon :name="c.icon" class="h-4 w-4" />
					</span>
					{{ c.label }}
				</NuxtLink>
			</div>
		</div>
	</section>
</template>
