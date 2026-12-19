<script setup lang="ts">
import { CopyIcon, CheckIcon, Share2Icon, HomeIcon } from "lucide-vue-next";
import { skuFor, type Shoe } from "~/lib/shoes";
import { Button } from "@/components/ui/button";

const props = defineProps<{ shoe: Shoe; colorwayCode?: string }>();

const { copy, copied } = useClipboard();
const requestUrl = useRequestURL();

const sku = computed(() => skuFor(props.shoe, props.colorwayCode));
const pageUrl = computed(() => `${requestUrl.origin}${requestUrl.pathname}`);

async function copyLink() {
	await copy(pageUrl.value);
}

async function share() {
	if (navigator.share) {
		await navigator.share({ title: props.shoe.name, url: pageUrl.value }).catch(() => {});
	} else {
		await copyLink();
	}
}
</script>

<template>
	<div class="flex flex-wrap items-center justify-between gap-3">
		<nav aria-label="Breadcrumb" class="flex min-w-0 items-center gap-1.5 text-sm text-muted-foreground">
			<NuxtLink to="/" class="inline-flex items-center gap-1 transition-colors hover:text-foreground">
				<HomeIcon class="h-3.5 w-3.5" /> Home
			</NuxtLink>
			<span class="text-border">/</span>
			<NuxtLink to="/products" class="transition-colors hover:text-foreground">Footwear</NuxtLink>
			<span class="text-border">/</span>
			<NuxtLink
				:to="`/category/${shoe.category}`"
				class="capitalize transition-colors hover:text-foreground"
			>
				{{ shoe.category }}
			</NuxtLink>
			<span class="text-border">/</span>
			<NuxtLink
				:to="`/products?brand=${shoe.brand.toLowerCase().replace(/\s+/g, '-')}`"
				class="truncate font-medium text-foreground"
			>
				{{ shoe.brand }}
			</NuxtLink>
		</nav>

		<div class="flex items-center gap-2">
			<span class="hidden text-xs text-muted-foreground sm:inline">SKU {{ sku }}</span>
			<Button variant="outline" size="sm" class="h-8 rounded-full px-3 text-xs" @click="copyLink">
				<CheckIcon v-if="copied" class="mr-1 h-3.5 w-3.5 text-primary" />
				<CopyIcon v-else class="mr-1 h-3.5 w-3.5" />
				{{ copied ? "Copied" : "Copy link" }}
			</Button>
			<Button variant="outline" size="sm" class="h-8 rounded-full px-3 text-xs" @click="share">
				<Share2Icon class="mr-1 h-3.5 w-3.5" /> Share
			</Button>
		</div>
	</div>
</template>
