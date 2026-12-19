<script setup lang="ts">
import { RulerIcon, ArrowLeftRightIcon } from "lucide-vue-next";
import { sizeGuide } from "~/lib/shoes";
import { Button } from "@/components/ui/button";

const selectedEu = ref(42);
const width = ref("D");

const conversions = computed(() => ({
	us: sizeGuide.euToUs(selectedEu.value),
	uk: sizeGuide.euToUk(selectedEu.value),
}));

const widths = sizeGuide.widths;

function step(delta: number) {
	const idx = sizeGuide.euSizes.indexOf(selectedEu.value);
	const next = sizeGuide.euSizes[Math.min(Math.max(idx + delta, 0), sizeGuide.euSizes.length - 1)];
	if (next) selectedEu.value = next;
}
</script>

<template>
	<section id="size-guide" class="border-b border-border bg-background py-14">
		<div class="mx-auto max-w-7xl px-4 sm:px-6">
			<div class="mb-8 max-w-xl">
				<p class="text-xs font-semibold uppercase tracking-widest text-primary">
					Less guessing, fewer returns
				</p>
				<h2 class="mt-1 font-heading text-2xl font-bold tracking-tight sm:text-3xl">
					Size & fit guide
				</h2>
				<p class="mt-2 text-sm text-muted-foreground">
					Convert between EU, US and UK sizing and find your width — backed
					by 3D-scanned lasts.
				</p>
			</div>

			<div class="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
				<!-- converter -->
				<div class="rounded-3xl border border-border bg-card p-6 shadow-xs">
					<p class="mb-3 flex items-center gap-2 text-sm font-semibold">
						<ArrowLeftRightIcon class="h-4 w-4 text-primary" /> EU → US / UK
					</p>
					<div class="flex items-center justify-between">
						<Button variant="outline" size="icon" class="h-10 w-10 rounded-full" aria-label="Smaller" @click="step(-1)">
							−
						</Button>
						<div class="text-center">
							<p class="font-heading text-4xl font-bold">EU {{ selectedEu }}</p>
							<p class="text-xs text-muted-foreground">select your EU size</p>
						</div>
						<Button variant="outline" size="icon" class="h-10 w-10 rounded-full" aria-label="Larger" @click="step(1)">
							+
						</Button>
					</div>
					<div class="mt-5 grid grid-cols-2 gap-3 text-center">
						<div class="rounded-2xl bg-secondary/70 px-3 py-3">
							<p class="text-xs text-muted-foreground">US</p>
							<p class="font-heading text-xl font-bold">{{ conversions.us }}</p>
						</div>
						<div class="rounded-2xl bg-secondary/70 px-3 py-3">
							<p class="text-xs text-muted-foreground">UK</p>
							<p class="font-heading text-xl font-bold">{{ conversions.uk }}</p>
						</div>
					</div>
					<div class="mt-4 flex items-center gap-2">
						<span class="h-2 w-2 rounded-full bg-chart-3" />
						<p class="text-xs text-muted-foreground">
							Shoe-specific fit notes appear on every product page.
						</p>
					</div>
				</div>

				<!-- width picker -->
				<div class="rounded-3xl border border-border bg-card p-6 shadow-xs">
					<p class="mb-1 flex items-center gap-2 text-sm font-semibold">
						<RulerIcon class="h-4 w-4 text-primary" /> Find your width
					</p>
					<p class="mb-4 text-xs text-muted-foreground">
						Widths are listed on the size tab of each product page.
					</p>
					<div class="grid gap-3 sm:grid-cols-3">
						<button
							v-for="w in widths"
							:key="w.code"
							class="rounded-2xl border p-4 text-left transition-all"
							:class="width === w.code ? 'border-primary bg-primary/10' : 'border-border bg-background hover:border-primary/40'"
							@click="width = w.code"
						>
							<span class="block font-heading text-lg font-bold" :class="width === w.code ? 'text-primary' : ''">
								{{ w.code }}
							</span>
							<span class="block text-xs font-semibold">{{ w.label }}</span>
							<span class="mt-1 block text-[11px] leading-snug text-muted-foreground">{{ w.desc }}</span>
						</button>
					</div>
					<div
						class="mt-4 rounded-2xl border border-dashed border-primary/30 bg-primary/5 px-4 py-3 text-xs text-muted-foreground"
					>
						<span class="font-semibold text-foreground">Tip:</span>
						Trace your bare foot on paper at day's end — if it spills past
						the outline, go {{ width === "B" ? "D" : width === "2E" ? "2E" : "2E or wide" }}.
					</div>
				</div>
			</div>
		</div>
	</section>
</template>
