<script setup lang="ts">
import { RulerIcon } from "lucide-vue-next";
import type { Shoe, ShoeCategory } from "~/lib/shoes";
import { Button } from "@/components/ui/button";

const props = defineProps<{ shoe: Shoe }>();

const tab = ref<"overview" | "specs" | "care" | "fit">("overview");
const widthFeedback = ref<string | null>(null);

const notifications = useNotificationsStore();

const tech: Record<ShoeCategory, { midsole: string; outsole: string; drop: string; weight: string; cushion: string }> = {
	running: { midsole: "Nitrogen-infused foam, 32mm stack", outsole: "Rubberized EVA pods", drop: "8mm", weight: "238g (EU 42)", cushion: "High" },
	sneakers: { midsole: "Dual-density foam + cupsole", outsole: "Natural rubber cupsole", drop: "6mm", weight: "310g (pair)", cushion: "Medium" },
	loafers: { midsole: "Leather board + cushioned insole", outsole: "Leather + rubber heel", drop: "4mm", weight: "340g (pair)", cushion: "Low" },
	boots: { midsole: "EVA + rubber shank", outsole: "Vibram-style lug rubber", drop: "12mm", weight: "520g (pair)", cushion: "Medium" },
	slides: { midsole: "Molded EVA with cork footbed", outsole: "Non-slip rubber", drop: "0mm", weight: "210g (pair)", cushion: "Medium" },
	trail: { midsole: "Dual-density EVA, rock plate", outsole: "4mm multidirectional lugs", drop: "10mm", weight: "380g (pair)", cushion: "High" },
	kids: { midsole: "Soft EVA, flexible at toe", outsole: "Non-marking rubber", drop: "6mm", weight: "180g (pair)", cushion: "Medium" },
	care: { midsole: "—", outsole: "—", drop: "—", weight: "Kit 340g", cushion: "—" },
};

const t = computed(() => tech[props.shoe.category]);

const specRows = computed(() => [
	["Upper", props.shoe.material],
	["Midsole", t.value.midsole],
	["Outsole", t.value.outsole],
	["Heel-to-toe drop", t.value.drop],
	["Weight", t.value.weight],
	["Cushioning", t.value.cushion],
	["Fit", props.shoe.fit],
	["Gender", props.shoe.gender],
]);

const careSteps = [
	"Remove laces and insoles, brush off dry dirt",
	"Wipe with a damp cloth — avoid soaking leather or suede",
	"Air dry at room temperature, away from direct heat",
	"Use the FreshStep protectant spray every 4–6 weeks",
];

// Fit meter: 0 = runs small … 4 = runs large
const fitIndex = computed(() => {
	const f = props.shoe.fit.toLowerCase();
	if (f.includes("narrow") || f.includes("small")) return 0;
	if (f.includes("room to grow")) return 2;
	if (f.includes("size up")) return 4;
	if (f.includes("large")) return 4;
	return 2;
});

const fitLabels = ["Runs Small", "Slightly Small", "True to Size", "Slightly Large", "Runs Large"];

function sendWidthFeedback(label: string) {
	widthFeedback.value = label;
	notifications.push({
		title: "Thanks for the feedback",
		body: `Width: ${label}. This helps other shoppers pick the right fit.`,
		href: "/",
	});
}
</script>

<template>
	<section id="specs" class="rounded-3xl border border-border bg-card">
		<!-- tab bar -->
		<div class="flex gap-1 overflow-x-auto border-b border-border p-2">
			<button
				v-for="tabDef in ([{ id: 'overview', label: 'Overview' }, { id: 'specs', label: 'Specs & tech' }, { id: 'care', label: 'Care' }, { id: 'fit', label: 'Fit' }] as const)"
				:key="tabDef.id"
				type="button"
				class="shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors"
				:class="tab === tabDef.id ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:bg-accent hover:text-foreground'"
				@click="tab = tabDef.id"
			>
				{{ tabDef.label }}
			</button>
		</div>

		<div class="p-5 sm:p-6">
			<!-- overview -->
			<div v-if="tab === 'overview'" class="space-y-4">
				<p class="text-sm leading-relaxed text-muted-foreground">
					The {{ shoe.name }} by {{ shoe.brand }} pairs a {{ shoe.material.toLowerCase() }}
					upper with a cushioned midsole tuned for all-day wear. Designed for the {{ shoe.gender }}
					foot, it ships with a 30-day exchange window and 2-year sole warranty.
				</p>
				<div class="grid gap-3 sm:grid-cols-3">
					<div class="rounded-2xl bg-secondary/50 p-4 text-sm">
						<p class="font-semibold">Materials</p>
						<p class="mt-1 text-muted-foreground">{{ shoe.material }}</p>
					</div>
					<div class="rounded-2xl bg-secondary/50 p-4 text-sm">
						<p class="font-semibold">Fit</p>
						<p class="mt-1 text-muted-foreground">{{ shoe.fit }}</p>
					</div>
					<div class="rounded-2xl bg-secondary/50 p-4 text-sm">
						<p class="font-semibold">Warranty</p>
						<p class="mt-1 text-muted-foreground">2 years on soles & stitching</p>
					</div>
				</div>
			</div>

			<!-- specs -->
			<div v-else-if="tab === 'specs'" class="overflow-x-auto">
				<table class="w-full text-sm">
					<tbody>
						<tr v-for="[k, v] in specRows" :key="k" class="border-b border-border last:border-0">
							<td class="w-40 py-2.5 pr-4 font-medium text-muted-foreground">{{ k }}</td>
							<td class="py-2.5">{{ v }}</td>
						</tr>
					</tbody>
				</table>
			</div>

			<!-- care -->
			<div v-else-if="tab === 'care'" class="space-y-3">
				<ol class="space-y-2 text-sm text-muted-foreground">
					<li v-for="(s, i) in careSteps" :key="s" class="flex gap-3">
						<span class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
							{{ i + 1 }}
						</span>
						{{ s }}
					</li>
				</ol>
				<p class="text-xs text-muted-foreground">Proper care can extend the life of your pair by months.</p>
			</div>

			<!-- fit -->
			<div v-else class="space-y-6">
				<!-- fit meter -->
				<div>
					<div class="mb-2 flex items-center justify-between">
						<p class="flex items-center gap-1.5 text-sm font-semibold">
							<RulerIcon class="h-4 w-4 text-primary" /> Length fit
						</p>
						<p class="text-xs text-muted-foreground">{{ fitLabels[fitIndex] }}</p>
					</div>
					<div class="relative h-2 rounded-full bg-secondary">
						<div
							class="absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-card bg-primary shadow"
							:style="{ left: `${(fitIndex / 4) * 100}%` }"
						/>
					</div>
					<div class="mt-1 flex justify-between text-[10px] text-muted-foreground">
						<span>Runs small</span><span>True to size</span><span>Runs large</span>
					</div>
					<p class="mt-2 text-xs text-muted-foreground">
						Based on {{ shoe.reviewCount.toLocaleString() }} verified reviews. This model: {{ shoe.fit }}.
					</p>
				</div>

				<!-- width feedback -->
				<div>
					<p class="mb-2 text-sm font-semibold">How's the width for you?</p>
					<div class="flex flex-wrap gap-2">
						<Button
							v-for="w in ['Too narrow', 'Just right', 'Too wide']"
							:key="w"
							variant="outline"
							class="h-9 rounded-full px-4 text-xs"
							:class="widthFeedback === w ? 'border-primary bg-primary/10 text-primary' : ''"
							@click="sendWidthFeedback(w)"
						>
							{{ w }}
						</Button>
					</div>
				</div>
			</div>
		</div>
	</section>
</template>
