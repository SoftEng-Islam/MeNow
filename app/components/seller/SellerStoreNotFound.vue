<script setup lang="ts">
import { ArrowLeftIcon, SearchIcon, StoreIcon } from "lucide-vue-next";
import { Button } from "@/components/ui/button";

defineProps<{ slug?: string }>();
</script>

<template>
	<div class="mx-auto flex max-w-2xl flex-col items-center px-4 py-20 text-center sm:px-6">
		<div class="flex h-20 w-20 items-center justify-center rounded-3xl bg-primary/10 text-primary">
			<StoreIcon class="h-9 w-9" />
		</div>
		<h1 class="mt-5 font-heading text-3xl font-bold tracking-tight">This storefront is not available</h1>
		<p class="mt-2 max-w-md text-sm text-muted-foreground">
			<template v-if="slug">
				We could not find a seller matching “{{ slug }}”. The store may have changed its link or stopped selling on MeNow.
			</template>
			<template v-else>
				The seller link is missing or no longer active.
			</template>
		</p>
		<div class="mt-6 flex flex-wrap justify-center gap-2">
			<Button class="rounded-full" as-child>
				<NuxtLink to="/products">
					<SearchIcon class="mr-1.5 h-4 w-4" /> Browse all footwear
				</NuxtLink>
			</Button>
			<Button variant="outline" class="rounded-full" as-child>
				<NuxtLink to="/">
					<ArrowLeftIcon class="mr-1.5 h-4 w-4" /> Back to home
				</NuxtLink>
			</Button>
		</div>
	</div>
</template>
