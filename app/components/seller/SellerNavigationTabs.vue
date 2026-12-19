<script setup lang="ts">
import { cn } from "@/lib/utils";
import type { SellerTab } from "~/lib/sellers";

defineProps<{
	modelValue: SellerTab;
	tabs: { value: SellerTab; label: string; count?: number }[];
}>();

const emit = defineEmits<{ "update:modelValue": [value: SellerTab] }>();

const { y } = useScroll();
const elevated = computed(() => y.value > 140);
</script>

<template>
	<nav
		class="sticky top-16 z-30 mt-4 border-y border-border bg-background/90 backdrop-blur-md transition-shadow"
		:class="elevated ? 'shadow-sm' : ''"
		aria-label="Seller store sections"
	>
		<div class="mx-auto max-w-7xl px-4 sm:px-6">
			<div v-auto-animate class="flex gap-1 overflow-x-auto py-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
				<button
					v-for="tab in tabs"
					:key="tab.value"
					type="button"
					class="relative flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-colors"
					:class="cn(
						modelValue === tab.value
							? 'bg-primary text-primary-foreground shadow-sm'
							: 'text-muted-foreground hover:bg-accent hover:text-foreground',
					)"
					:aria-current="modelValue === tab.value ? 'page' : undefined"
					@click="emit('update:modelValue', tab.value)"
				>
					{{ tab.label }}
					<span
						v-if="tab.count !== undefined"
						class="rounded-full px-1.5 py-0.5 text-[10px] font-bold"
						:class="modelValue === tab.value ? 'bg-primary-foreground/20' : 'bg-secondary text-muted-foreground'"
					>
						{{ tab.count }}
					</span>
				</button>
			</div>
		</div>
	</nav>
</template>
