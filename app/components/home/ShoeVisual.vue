<script setup lang="ts">
import type { ShoeTint } from "~/lib/shoes";

defineProps<{
	tint?: ShoeTint;
	variant?: "runner" | "boot" | "loafer" | "slide";
	image?: string;
}>();
</script>

<template>
	<img
		v-if="image"
		:src="image"
		alt=""
		class="h-full w-full object-contain drop-shadow-lg"
		loading="lazy"
	>
	<svg
		v-else
		viewBox="0 0 120 64"
		fill="none"
		class="h-full w-full"
		aria-hidden="true"
	>
		<!-- sole -->
		<path
			class="fill-current opacity-90"
			d="M10 47c0-3.5 2.4-5.8 6-7l7-1.2c11-1.9 23-3.6 35-2.9 14 .8 30 3.6 38.5 8.6 3.8 2.2 6 6.3 5 10.3-.9 3.8-4.6 6.2-9.2 6.2H18.5c-5.2 0-8.5-2.9-8.5-7.3V47Z"
		/>
		<!-- midsole line -->
		<path
			class="stroke-background/60"
			stroke-width="1.6"
			stroke-linecap="round"
			d="M13 43.5c4-1.4 10-2.3 17-2.7 12-0.8 24-0.4 34 .8 8 .9 17 2.4 26 4.5"
			fill="none"
		/>
		<!-- upper -->
		<path
			class="fill-current"
			d="M14.5 42.5C13 28 20 17 34 14c11-2 24 0 33 7 4.6 3.7 9.6 7.2 15.5 9.8l14 6.2c2.6 1.2 4.4 3.6 4.9 6.5.4 2.4-.6 4.8-2.4 6.2-2 1.5-4.6 2-7.2 1.5L45 41.6c-9.6-1.2-19.4-1-28.5.9z"
		/>
		<!-- toe cap -->
		<path
			class="fill-current opacity-60"
			d="M88 27.5c4.5 2.6 9 5.8 13.4 9.3.9.7 1.8 1.7 2.3 2.9l-7.4-2.5c-3.4-1.3-6.8-2.4-10.3-3.2z"
		/>
		<!-- heel counter -->
		<path
			class="fill-current opacity-75"
			d="M16 28c3-9 10-15 21-16.5 4-.6 8-.8 12-.4v12.6c-9 1-18 1.2-27.5.8-2-.1-4-.3-5.5-.5z"
		/>
		<!-- collar opening -->
		<path
			class="fill-background"
			d="M40 15.5c-2.5 3.4-4 7.6-4.2 12.2 3.8-.3 7.6-.2 11.2.4 2.5-3.6 4-8 4.3-12.6z"
		/>
		<!-- laces -->
		<g class="stroke-background/50" stroke-width="1.8" stroke-linecap="round">
			<path d="M52 20.5l9 2.6M49 25l10 2.8M46.5 29.5l10.5 3" fill="none" />
		</g>
		<!-- swoosh-ish accent stripe -->
		<path
			class="fill-current opacity-40"
			d="M20 36.5c10-2.6 20-3.4 30-2.4 4 .4 8 1.1 12 2.2l-2 3.4c-8-1.6-17-2.2-26-1.6-8 .6-16 2-24 4z"
		/>
	</svg>
</template>
