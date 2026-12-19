<script setup lang="ts">
import { SearchIcon, ArrowRightIcon, ChevronDownIcon } from "lucide-vue-next";
import { shoes } from "~/lib/shoes";
import { Input } from "@/components/ui/input";
import {
	Popover,
	PopoverContent,
	PopoverTrigger,
} from "@/components/ui/popover";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuRadioGroup,
	DropdownMenuRadioItem,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const query = ref("");
const open = ref(false);
const scope = ref<"all" | "men" | "women">("all");

const results = computed(() => {
	const q = query.value.trim().toLowerCase();
	if (q.length < 2) return [];
	return shoes
		.filter((s) => {
			if (scope.value !== "all") {
				if (s.gender !== scope.value && s.gender !== "unisex") return false;
			}
			return (
				s.name.toLowerCase().includes(q)
				|| s.brand.toLowerCase().includes(q)
				|| s.category.includes(q)
			);
		})
		.slice(0, 6);
});

const scopeLabels: Record<string, string> = { all: "All", men: "Men", women: "Women" };

function go(shoeId: string) {
	open.value = false;
	query.value = "";
	navigateTo(`/e-commerce/${shoeId}`);
}

function searchAll() {
	const q = query.value.trim();
	open.value = false;
	if (!q) return;
	navigateTo({ path: "/search", query: { q, scope: scope.value === "all" ? undefined : scope.value } });
}
</script>

<template>
	<Popover v-model:open="open">
		<PopoverTrigger as-child class="w-full">
			<div class="relative flex w-full items-center">
				<SearchIcon
					class="pointer-events-none absolute left-3 top-1/2 z-10 h-4 w-4 -translate-y-1/2 text-muted-foreground"
				/>
				<Input
					v-model="query"
					type="search"
					placeholder="Search shoes, brands, categories…"
					class="h-10 w-full rounded-full border-border bg-card pl-9 pr-24 text-sm shadow-xs"
					@focus="open = true"
					@keydown.enter.prevent="searchAll"
				/>
				<DropdownMenu>
					<DropdownMenuTrigger as-child>
						<button
							class="absolute right-1 top-1/2 flex -translate-y-1/2 items-center gap-1 rounded-full bg-secondary px-2.5 py-1 text-[11px] font-medium text-muted-foreground hover:text-foreground"
						>
							{{ scopeLabels[scope] }}
							<ChevronDownIcon class="h-3 w-3" />
						</button>
					</DropdownMenuTrigger>
					<DropdownMenuContent align="end" class="w-32">
						<DropdownMenuRadioGroup v-model="scope">
							<DropdownMenuRadioItem
								v-for="(label, key) in scopeLabels"
								:key="key"
								:value="key"
								class="cursor-pointer"
							>
								{{ label }}
							</DropdownMenuRadioItem>
						</DropdownMenuRadioGroup>
					</DropdownMenuContent>
				</DropdownMenu>
			</div>
		</PopoverTrigger>
		<PopoverContent
			class="w-[var(--reka-popover-trigger-width)] p-2"
			align="start"
			side="bottom"
		>
			<div class="max-h-80 overflow-y-auto">
				<p
					v-if="results.length === 0"
					class="px-3 py-4 text-center text-sm text-muted-foreground"
				>
					No matches for “{{ query }}”. Try a brand or category.
				</p>
				<button
					v-for="s in results"
					:key="s.id"
					class="flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2 text-left text-sm hover:bg-accent"
					@click="go(s.id)"
				>
					<span class="min-w-0">
						<span class="block truncate font-medium">{{ s.name }}</span>
						<span class="block truncate text-xs text-muted-foreground">
							{{ s.brand }} · {{ s.category }}
						</span>
					</span>
					<span class="shrink-0 font-semibold">${{ s.price }}</span>
				</button>
				<NuxtLink
					v-if="results.length > 0"
					:to="{ path: '/search', query: { q: query.trim(), scope: scope === 'all' ? undefined : scope } }"
					class="mt-1 flex items-center justify-center gap-1 rounded-lg border border-border px-3 py-2 text-xs font-medium text-muted-foreground hover:bg-accent"
					@click="open = false"
				>
					View all results <ArrowRightIcon class="h-3 w-3" />
				</NuxtLink>
			</div>
		</PopoverContent>
	</Popover>
</template>
