<script setup lang="ts">
import {
	StarIcon,
	BadgeCheckIcon,
	CameraIcon,
	ThumbsUpIcon,
	PenLineIcon,
} from "lucide-vue-next";
import { allReviews, reviewsFor, tintBgClasses, type Shoe } from "~/lib/shoes";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
	DialogFooter,
	DialogClose,
} from "@/components/ui/dialog";

const props = defineProps<{ shoe: Shoe }>();

const notifications = useNotificationsStore();

const productReviews = computed(() => {
	const list = reviewsFor(props.shoe.id, props.shoe.name);
	return list.length ? list : allReviews.slice(0, 6);
});

const sort = ref<"helpful" | "high" | "low">("helpful");
const ratingFilter = ref<number | null>(null);

const helpful = useLocalStorage<string[]>("menow-review-helpful", []);
const fitVotes = useLocalStorage<Record<string, number>>("menow-fit-votes", {
	small: 18, true: 64, large: 12, narrow: 22, wide: 9,
});

const sorted = computed(() => {
	let list = [...productReviews.value];
	if (ratingFilter.value) list = list.filter(r => r.rating === ratingFilter.value);
	if (sort.value === "high") list.sort((a, b) => b.rating - a.rating);
	else if (sort.value === "low") list.sort((a, b) => a.rating - b.rating);
	else list.sort((a, b) => b.rating - a.rating);
	return list;
});

// deterministic rating histogram biased to the product's average
const histogram = computed(() => {
	const total = Math.max(props.shoe.reviewCount, productReviews.value.length * 10);
	const bars: { stars: number; pct: number; count: number }[] = [];
	for (let s = 5; s >= 1; s--) {
		const bias = s === Math.round(props.shoe.rating) ? 0.45 : s === Math.round(props.shoe.rating) - 1 ? 0.25 : 0.08;
		const count = Math.round(total * bias);
		bars.push({ stars: s, pct: Math.round(bias * 100), count });
	}
	return bars;
});

const fitSummary = computed(() => {
	const t = fitVotes.value;
	const sum = t.small + t.true + t.large;
	return {
		truePct: Math.round((t.true / sum) * 100),
		notes: [
			{ label: "Runs small", pct: Math.round((t.small / sum) * 100) },
			{ label: "True to size", pct: Math.round((t.true / sum) * 100) },
			{ label: "Runs large", pct: Math.round((t.large / sum) * 100) },
		],
	};
});

function toggleHelpful(id: string) {
	helpful.value = helpful.value.includes(id)
		? helpful.value.filter(h => h !== id)
		: [...helpful.value, id];
}

function voteFit(key: string) {
	fitVotes.value = { ...fitVotes.value, [key]: (fitVotes.value[key] ?? 0) + 1 };
}

const reviewOpen = ref(false);
const draft = reactive({ name: "", rating: 5, title: "", body: "" });

function submitReview() {
	reviewOpen.value = false;
	draft.name = ""; draft.title = ""; draft.body = "";
	notifications.push({
		title: "Review submitted",
		body: "Thanks! Your review will appear after moderation.",
		href: "#reviews",
	});
}
</script>

<template>
	<section id="reviews" class="space-y-6">
		<div class="flex flex-wrap items-end justify-between gap-3">
			<div>
				<p class="text-xs font-semibold uppercase tracking-widest text-primary">Reviews</p>
				<h2 class="mt-1 font-heading text-xl font-bold tracking-tight sm:text-2xl">
					What buyers say
				</h2>
			</div>
			<Button class="h-10 rounded-full" @click="reviewOpen = true">
				<PenLineIcon class="mr-1.5 h-4 w-4" /> Write a review
			</Button>
		</div>

		<div class="grid gap-6 lg:grid-cols-[300px_1fr]">
			<!-- summary column -->
			<div class="space-y-5 rounded-3xl border border-border bg-card p-5">
				<div class="flex items-end gap-2">
					<span class="font-heading text-5xl font-bold">{{ shoe.rating }}</span>
					<div class="pb-1.5">
						<div class="flex gap-0.5">
							<StarIcon
								v-for="i in 5"
								:key="i"
								class="h-4 w-4"
								:class="i <= Math.round(shoe.rating) ? 'fill-warning text-warning' : 'text-border'"
							/>
						</div>
						<p class="mt-0.5 text-xs text-muted-foreground">{{ shoe.reviewCount.toLocaleString() }} ratings</p>
					</div>
				</div>

				<div class="space-y-1.5">
					<button
						v-for="b in histogram"
						:key="b.stars"
						type="button"
						class="flex w-full items-center gap-2 text-xs"
						@click="ratingFilter = ratingFilter === b.stars ? null : b.stars"
					>
						<span class="w-7 text-muted-foreground">{{ b.stars }}★</span>
						<span class="h-2 flex-1 overflow-hidden rounded-full bg-secondary">
							<span class="block h-full rounded-full bg-warning" :style="{ width: `${b.pct}%` }" />
						</span>
						<span class="w-14 text-right text-muted-foreground">{{ b.pct }}%</span>
					</button>
				</div>

				<div class="border-t border-border pt-4">
					<p class="text-sm font-semibold">Fit accuracy</p>
					<p class="mt-0.5 text-xs text-muted-foreground">{{ fitSummary.truePct }}% say it fits true to size</p>
					<div class="mt-2 space-y-1.5">
						<div v-for="n in fitSummary.notes" :key="n.label" class="flex items-center gap-2 text-xs">
							<span class="w-24 text-muted-foreground">{{ n.label }}</span>
							<span class="h-1.5 flex-1 rounded-full bg-secondary">
								<span class="block h-full rounded-full bg-primary" :style="{ width: `${n.pct}%` }" />
							</span>
							<span class="w-8 text-right">{{ n.pct }}%</span>
						</div>
					</div>
					<div class="mt-3 flex flex-wrap gap-1.5">
						<button
							v-for="(pct, key) in { small: fitVotes.small, true: fitVotes.true, large: fitVotes.large }"
							:key="key"
							type="button"
							class="rounded-full border border-border px-2.5 py-1 text-[11px] text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
							@click="voteFit(key as string)"
						>
							{{ key === 'small' ? 'Runs small' : key === 'true' ? 'True to size' : 'Runs large' }} +1
						</button>
					</div>
				</div>
			</div>

			<!-- review list -->
			<div class="space-y-4">
				<!-- photo strip -->
				<div v-if="shoe.image" class="flex gap-2 overflow-x-auto pb-1">
					<div
						v-for="i in 4"
						:key="i"
						class="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-border"
						:class="tintBgClasses[shoe.tint]"
					>
						<img :src="shoe.image" alt="" class="h-full w-full object-cover opacity-90" loading="lazy">
						<CameraIcon class="absolute bottom-1 right-1 h-3.5 w-3.5 rounded bg-card/80 p-0.5 text-foreground" />
					</div>
				</div>

				<!-- controls -->
				<div class="flex flex-wrap items-center gap-2">
					<div class="flex rounded-full border border-border p-0.5">
						<button
							v-for="s in ([{ id: 'helpful', label: 'Top' }, { id: 'high', label: 'Highest' }, { id: 'low', label: 'Lowest' }] as const)"
							:key="s.id"
							type="button"
							class="rounded-full px-3 py-1 text-xs font-medium transition-colors"
							:class="sort === s.id ? 'bg-primary text-primary-foreground' : 'text-muted-foreground'"
							@click="sort = s.id"
						>
							{{ s.label }}
						</button>
					</div>
					<span v-if="ratingFilter" class="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
						{{ ratingFilter }}★ only
						<button class="ml-1" @click="ratingFilter = null">✕</button>
					</span>
				</div>

				<!-- list -->
				<ul v-auto-animate class="space-y-4">
					<li
						v-for="r in sorted"
						:key="r.id"
						class="rounded-2xl border border-border bg-card p-4"
					>
						<div class="flex items-start justify-between gap-3">
							<div>
								<p class="flex items-center gap-1.5 text-sm font-semibold">
									{{ r.name }}
									<BadgeCheckIcon v-if="r.verified" class="h-4 w-4 text-primary" />
								</p>
								<p class="text-xs text-muted-foreground">{{ r.product }} · {{ r.time ?? "Verified buyer" }}</p>
							</div>
							<div class="flex gap-0.5">
								<StarIcon
									v-for="i in 5"
									:key="i"
									class="h-3.5 w-3.5"
									:class="i <= r.rating ? 'fill-warning text-warning' : 'text-border'"
								/>
							</div>
						</div>
						<p class="mt-2 text-sm font-medium">{{ r.title }}</p>
						<p class="mt-1 text-sm leading-relaxed text-muted-foreground">{{ r.body }}</p>
						<p class="mt-2 text-xs text-muted-foreground">{{ r.sizeNote }}</p>
						<div class="mt-3 flex items-center gap-3">
							<button
								type="button"
								class="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs transition-colors"
								:class="helpful.includes(r.id) ? 'border-primary bg-primary/10 text-primary' : 'border-border text-muted-foreground hover:border-primary/40'"
								@click="toggleHelpful(r.id)"
							>
								<ThumbsUpIcon class="h-3.5 w-3.5" /> Helpful
							</button>
							<span v-if="r.photos" class="text-xs text-muted-foreground">📷 {{ r.photos }} photo{{ r.photos > 1 ? "s" : "" }}</span>
						</div>
					</li>
				</ul>
				<p v-if="sorted.length === 0" class="py-8 text-center text-sm text-muted-foreground">
					No reviews match this filter.
				</p>
			</div>
		</div>
	</section>

	<!-- write review dialog -->
	<Dialog v-model:open="reviewOpen">
		<DialogContent class="sm:max-w-md">
			<DialogHeader>
				<DialogTitle>Write a review — {{ shoe.name }}</DialogTitle>
			</DialogHeader>
			<div class="space-y-3">
				<div class="flex gap-1">
					<button
						v-for="i in 5"
						:key="i"
						type="button"
						aria-label="Rate"
						@click="draft.rating = i"
					>
						<StarIcon
							class="h-7 w-7 transition-colors"
							:class="i <= draft.rating ? 'fill-warning text-warning' : 'text-border'"
						/>
					</button>
				</div>
				<Input v-model="draft.name" placeholder="Your name" />
				<Input v-model="draft.title" placeholder="Review title" />
				<Textarea v-model="draft.body" placeholder="What did you think? Fit, comfort, durability…" rows="4" />
			</div>
			<DialogFooter>
				<DialogClose as-child>
					<Button variant="outline" class="rounded-full">Cancel</Button>
				</DialogClose>
				<Button class="rounded-full" @click="submitReview">Submit review</Button>
			</DialogFooter>
		</DialogContent>
	</Dialog>
</template>
