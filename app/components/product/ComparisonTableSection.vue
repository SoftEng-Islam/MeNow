<script setup lang="ts">
import { StarIcon, ArrowRightIcon } from "lucide-vue-next";
import { shoes, tintBgClasses, tintTextClasses, type Shoe } from "~/lib/shoes";
import { Button } from "@/components/ui/button";

const props = defineProps<{ shoe: Shoe }>();

const rows = computed(() => {
	const pool = [props.shoe, ...shoes.filter(s => s.category === props.shoe.category && s.id !== props.shoe.id)];
	return pool.slice(0, 4);
});

// deterministic pseudo-specs keyed by product id
function hash(id: string) {
	return id.split("").reduce((a, c) => a + c.charCodeAt(0), 0);
}
const drops = [4, 6, 8, 10, 12];
const cushions = ["Low", "Medium", "High"];
const waterproof = ["No", "Water-resistant", "Waterproof"];

const spec = (s: Shoe) => {
	const h = hash(s.id);
	return {
		drop: `${drops[h % drops.length]}mm`,
		cushion: cushions[h % cushions.length],
		weight: `${220 + (h % 5) * 40}g`,
		wp: waterproof[h % waterproof.length],
	};
};
</script>

<template>
	<section v-if="rows.length > 1" class="space-y-4">
		<div class="flex items-end justify-between">
			<div>
				<p class="text-xs font-semibold uppercase tracking-widest text-primary">Compare</p>
				<h2 class="mt-1 font-heading text-xl font-bold tracking-tight sm:text-2xl">
					Similar {{ shoe.category }} models
				</h2>
			</div>
			<Button variant="outline" class="hidden rounded-full sm:inline-flex" as-child>
				<NuxtLink :to="`/category/${shoe.category}`">See all {{ shoe.category }}</NuxtLink>
			</Button>
		</div>

		<div class="overflow-x-auto rounded-3xl border border-border bg-card">
			<table class="w-full min-w-[640px] text-sm">
				<thead>
					<tr class="border-b border-border text-left">
						<th class="px-4 py-3 font-medium text-muted-foreground">Product</th>
						<th class="px-4 py-3 font-medium text-muted-foreground">Price</th>
						<th class="px-4 py-3 font-medium text-muted-foreground">Rating</th>
						<th class="px-4 py-3 font-medium text-muted-foreground">Drop</th>
						<th class="px-4 py-3 font-medium text-muted-foreground">Cushion</th>
						<th class="px-4 py-3 font-medium text-muted-foreground">Weight</th>
						<th class="px-4 py-3 font-medium text-muted-foreground">Waterproof</th>
						<th class="px-4 py-3" />
					</tr>
				</thead>
				<tbody v-auto-animate>
					<tr
						v-for="s in rows"
						:key="s.id"
						class="border-b border-border last:border-0"
						:class="s.id === shoe.id ? 'bg-primary/5' : ''"
					>
						<td class="px-4 py-3">
							<NuxtLink :to="`/e-commerce/${s.id}`" class="flex items-center gap-3">
								<span
									class="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl"
									:class="tintBgClasses[s.tint]"
								>
									<HomeShoeVisual :tint="s.tint" :image="s.image" :class="['h-9 w-9', tintTextClasses[s.tint]]" />
								</span>
								<span>
									<span class="block font-semibold" :class="s.id === shoe.id ? 'text-primary' : ''">{{ s.name }}</span>
									<span class="block text-xs text-muted-foreground">{{ s.brand }}</span>
								</span>
							</NuxtLink>
						</td>
						<td class="px-4 py-3 font-semibold">${{ s.price }}</td>
						<td class="px-4 py-3">
							<span class="inline-flex items-center gap-1">
								<StarIcon class="h-3.5 w-3.5 fill-warning text-warning" /> {{ s.rating }}
							</span>
						</td>
						<td class="px-4 py-3">{{ spec(s).drop }}</td>
						<td class="px-4 py-3">{{ spec(s).cushion }}</td>
						<td class="px-4 py-3">{{ spec(s).weight }}</td>
						<td class="px-4 py-3">
							<span
								class="rounded-full px-2 py-0.5 text-[11px] font-medium"
								:class="spec(s).wp === 'Waterproof' ? 'bg-primary/10 text-primary' : 'bg-secondary text-muted-foreground'"
							>
								{{ spec(s).wp }}
							</span>
						</td>
						<td class="px-4 py-3 text-right">
							<Button v-if="s.id !== shoe.id" size="sm" variant="outline" class="h-8 rounded-full px-3 text-xs" as-child>
								<NuxtLink :to="`/e-commerce/${s.id}`">
									View <ArrowRightIcon class="ml-1 h-3 w-3" />
								</NuxtLink>
							</Button>
							<span v-else class="text-xs font-semibold text-primary">This item</span>
						</td>
					</tr>
				</tbody>
			</table>
		</div>
	</section>
</template>
