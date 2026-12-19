<script setup lang="ts">
import {
	BadgeCheckIcon,
	StarIcon,
	RulerIcon,
	SparklesIcon,
	DropletsIcon,
	WindIcon,
} from "lucide-vue-next";
import {
	colorwaysFor,
	productAddOns,
	sizeGuide,
	sizeUnitConversions,
	stockForSize,
	type Colorway,
	type Shoe,
} from "~/lib/shoes";

const props = defineProps<{
	shoe: Shoe;
	colorway: Colorway;
	size: number | null;
	width: string;
	bundleIds: string[];
}>();

const emit = defineEmits<{
	"update:colorway": [Colorway];
	"update:size": [number | null];
	"update:width": [string];
	"update:bundleIds": [string[]];
}>();

const colorways = computed(() => colorwaysFor(props.shoe));
const unit = ref<"eu" | "us" | "uk">("eu");
const sizeGuideOpen = ref(false);

const highlights = computed(() => [
	{ icon: SparklesIcon, text: props.shoe.material },
	{ icon: WindIcon, text: `Breathable knit upper · ${props.shoe.fit}` },
	{ icon: DropletsIcon, text: props.shoe.category === "trail" || props.shoe.category === "boots" ? "Water-resistant treatment" : "All-day cushioned midsole" },
]);

const installPrice = computed(() => (props.shoe.price / 4).toFixed(2));

function toggleBundle(id: string) {
	const next = props.bundleIds.includes(id)
		? props.bundleIds.filter(b => b !== id)
		: [...props.bundleIds, id];
	emit("update:bundleIds", next);
}
</script>

<template>
	<div class="space-y-5">
		<!-- brand + title -->
		<div>
			<div class="flex flex-wrap items-center gap-2">
				<NuxtLink
					:to="`/products?brand=${shoe.brand.toLowerCase().replace(/\s+/g, '-')}`"
					class="text-sm font-semibold text-primary hover:underline"
				>
					{{ shoe.brand }}
				</NuxtLink>
				<span
					v-if="shoe.tags.includes('bestseller')"
					class="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 text-[11px] font-semibold text-primary"
				>
					<BadgeCheckIcon class="h-3 w-3" /> Best seller
				</span>
				<span
					v-if="shoe.tags.includes('new')"
					class="rounded-full bg-chart-5/10 px-2 py-0.5 text-[11px] font-semibold text-chart-5"
				>
					New
				</span>
			</div>
			<h1 class="mt-1.5 font-heading text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
				{{ shoe.name }}
			</h1>
			<a href="#reviews" class="mt-1.5 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
				<span class="flex gap-0.5">
					<StarIcon
						v-for="i in 5"
						:key="i"
						class="h-3.5 w-3.5"
						:class="i <= Math.round(shoe.rating) ? 'fill-warning text-warning' : 'text-border'"
					/>
				</span>
				{{ shoe.rating }} · {{ shoe.reviewCount.toLocaleString() }} ratings
			</a>
		</div>

		<!-- price -->
		<div class="rounded-2xl border border-border bg-card p-4">
			<div class="flex flex-wrap items-end gap-3">
				<span class="font-heading text-3xl font-bold">${{ shoe.price }}</span>
				<span v-if="shoe.compareAt" class="pb-1 text-lg text-muted-foreground line-through">
					${{ shoe.compareAt }}
				</span>
				<span
					v-if="shoe.discount"
					class="rounded-full bg-destructive/10 px-2.5 py-1 text-xs font-bold text-destructive"
				>
					{{ shoe.discount }}% OFF
				</span>
			</div>
			<p class="mt-1 text-xs text-muted-foreground">
				or 4 interest-free payments of <span class="font-semibold text-foreground">${{ installPrice }}</span>
				· price includes VAT
			</p>
		</div>

		<!-- colorways -->
		<div>
			<p class="mb-2 text-sm font-semibold">
				Colorway: <span class="font-normal text-muted-foreground">{{ colorway.name }}</span>
			</p>
			<div class="flex flex-wrap gap-2">
				<button
					v-for="c in colorways"
					:key="c.code"
					type="button"
					class="flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors"
					:class="colorway.code === c.code ? 'border-primary bg-primary/10 text-primary' : 'border-border hover:border-primary/40'"
					@click="emit('update:colorway', c)"
				>
					<span class="h-3.5 w-3.5 rounded-full border border-border" :class="c.swatch" />
					{{ c.name }}
				</button>
			</div>
		</div>

		<!-- size matrix -->
		<div>
			<div class="mb-2 flex items-center justify-between">
				<p class="text-sm font-semibold">Select size</p>
				<div class="flex rounded-full border border-border p-0.5">
					<button
						v-for="u in (['eu', 'us', 'uk'] as const)"
						:key="u"
						type="button"
						class="rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase transition-colors"
						:class="unit === u ? 'bg-primary text-primary-foreground' : 'text-muted-foreground'"
						@click="unit = u"
					>
						{{ u }}
					</button>
				</div>
			</div>

			<div v-auto-animate class="grid grid-cols-4 gap-2 sm:grid-cols-6">
				<button
					v-for="s in shoe.sizes"
					:key="s"
					type="button"
					class="flex h-11 flex-col items-center justify-center rounded-xl border text-sm font-medium transition-colors"
					:class="[
						size === s ? 'border-primary bg-primary text-primary-foreground' : 'border-border bg-card hover:border-primary/50',
						stockForSize(shoe, s).tone === 'out' ? 'opacity-40 line-through' : '',
					]"
					@click="emit('update:size', size === s ? null : s)"
				>
					<span>{{ sizeUnitConversions(s, unit) }}</span>
					<span
						class="text-[9px] font-normal leading-none"
						:class="size === s ? 'text-primary-foreground/80' : stockForSize(shoe, s).tone === 'low' ? 'text-warning' : 'text-muted-foreground'"
					>
						{{ unit === 'eu' ? `EU ${s}` : stockForSize(shoe, s).tone === 'out' ? 'Out' : stockForSize(shoe, s).tone === 'low' ? 'Low' : '' }}
					</span>
				</button>
			</div>

			<button
				type="button"
				class="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:underline"
				@click="sizeGuideOpen = true"
			>
				<RulerIcon class="h-3.5 w-3.5" /> Find my size — EU/US/UK & width guide
			</button>
		</div>

		<!-- width -->
		<div>
			<p class="mb-2 text-sm font-semibold">Width</p>
			<div class="flex gap-2">
				<button
					v-for="w in sizeGuide.widths"
					:key="w.code"
					type="button"
					class="flex-1 rounded-xl border px-3 py-2 text-left transition-colors"
					:class="width === w.code ? 'border-primary bg-primary/10' : 'border-border hover:border-primary/40'"
					@click="emit('update:width', w.code)"
				>
					<span class="block text-sm font-bold" :class="width === w.code ? 'text-primary' : ''">{{ w.code }}</span>
					<span class="block text-[11px] text-muted-foreground">{{ w.label }}</span>
				</button>
			</div>
		</div>

		<!-- highlights -->
		<ul class="space-y-1.5 text-sm text-muted-foreground">
			<li v-for="h in highlights" :key="h.text" class="flex items-center gap-2">
				<component :is="h.icon" class="h-4 w-4 shrink-0 text-primary" />
				{{ h.text }}
			</li>
		</ul>

		<!-- mini FBT -->
		<div class="rounded-2xl border border-border bg-card p-4">
			<p class="mb-2 text-sm font-semibold">Frequently bought together</p>
			<div class="space-y-1.5">
				<label
					v-for="a in productAddOns.slice(0, 3)"
					:key="a.id"
					class="flex cursor-pointer items-center gap-2.5 rounded-lg px-1 py-1 text-sm transition-colors hover:bg-accent"
				>
					<input
						type="checkbox"
						class="h-4 w-4 accent-[var(--primary)]"
						:checked="bundleIds.includes(a.id)"
						@change="toggleBundle(a.id)"
					>
					<span class="min-w-0 flex-1 truncate">{{ a.name }}</span>
					<span class="text-xs text-muted-foreground">+${{ a.price }}</span>
				</label>
			</div>
		</div>
	</div>

	<!-- size guide drawer -->
	<USlideover v-model:open="sizeGuideOpen" side="right" title="Size & fit guide">
		<template #body>
			<div class="space-y-6 px-5 py-4">
				<div>
					<h3 class="font-heading text-sm font-bold">EU → US / UK</h3>
					<div class="mt-2 grid grid-cols-3 gap-2 text-center text-xs">
						<span class="font-semibold text-muted-foreground">EU</span>
						<span class="font-semibold text-muted-foreground">US</span>
						<span class="font-semibold text-muted-foreground">UK</span>
						<template v-for="eu in sizeGuide.euSizes.slice(0, 6)" :key="eu">
							<span>{{ eu }}</span>
							<span>{{ sizeGuide.euToUs(eu) }}</span>
							<span>{{ sizeGuide.euToUk(eu) }}</span>
						</template>
					</div>
				</div>
				<div>
					<h3 class="font-heading text-sm font-bold">Widths</h3>
					<ul class="mt-2 space-y-2 text-sm text-muted-foreground">
						<li v-for="w in sizeGuide.widths" :key="w.code">
							<span class="font-semibold text-foreground">{{ w.code }}</span> — {{ w.label }}: {{ w.desc }}
						</li>
					</ul>
				</div>
				<p class="rounded-xl bg-secondary/60 p-3 text-xs text-muted-foreground">
					This shoe fits {{ shoe.fit.toLowerCase() }}. Not sure? Order two sizes — exchanges are free for 30 days.
				</p>
			</div>
		</template>
	</USlideover>
</template>
