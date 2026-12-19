<script setup lang="ts">
import {
	BadgeCheckIcon,
	PackageIcon,
	SearchIcon,
	StarIcon,
	ThumbsUpIcon,
	TruckIcon,
} from "lucide-vue-next";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import {
	compactNumber,
	ratingBreakdownFor,
	reviewsForSeller,
	type Seller,
} from "~/lib/sellers";
import type { Shoe } from "~/lib/shoes";

const props = defineProps<{
	seller: Seller;
	products: Shoe[];
}>();

const ratingFilter = ref<"all" | number>("all");
const search = ref("");
const debouncedSearch = ref("");
const sort = ref<"recent" | "highest" | "lowest">("recent");

const updateSearch = useDebounceFn((value: string) => {
	debouncedSearch.value = value;
}, 250);

watch(search, value => updateSearch(value));

const breakdown = computed(() => ratingBreakdownFor(props.seller));
const reviews = computed(() => reviewsForSeller(props.seller, props.products));

const metricScores = computed(() => [
	{ label: "Packaging", value: Math.min(5, props.seller.rating + 0.1), icon: PackageIcon },
	{ label: "Shipping speed", value: Math.max(0, props.seller.rating - 0.1), icon: TruckIcon },
	{ label: "Item accuracy", value: Math.min(5, props.seller.rating + 0.05), icon: BadgeCheckIcon },
]);

const ratingOptions = [
	{ value: "all", label: "All ratings" },
	{ value: 5, label: "5★" },
	{ value: 4, label: "4★" },
	{ value: 3, label: "3★" },
	{ value: 2, label: "2★" },
	{ value: 1, label: "1★" },
] as const;

const filteredReviews = computed(() => {
	let list = reviews.value.filter((review) => {
		if (ratingFilter.value !== "all" && review.rating !== ratingFilter.value) return false;
		const term = debouncedSearch.value.trim().toLowerCase();
		if (!term) return true;
		return [review.author, review.title, review.body, review.productName]
			.join(" ")
			.toLowerCase()
			.includes(term);
	});

	if (sort.value === "highest") list = [...list].sort((a, b) => b.rating - a.rating);
	if (sort.value === "lowest") list = [...list].sort((a, b) => a.rating - b.rating);
	return list;
});
</script>

<template>
	<section class="mx-auto max-w-7xl px-4 pt-8 sm:px-6">
		<div class="grid gap-6 lg:grid-cols-[320px_minmax(0,1fr)]">
			<aside class="space-y-4">
				<div class="rounded-2xl border border-border bg-card p-5">
					<p class="text-xs font-semibold uppercase tracking-widest text-primary">Seller rating</p>
					<div class="mt-2 flex items-end gap-2">
						<span class="font-heading text-4xl font-bold tracking-tight">{{ seller.rating.toFixed(1) }}</span>
						<span class="pb-1 text-sm text-muted-foreground">out of 5</span>
					</div>
					<div class="mt-1 flex gap-0.5">
						<StarIcon
							v-for="star in 5"
							:key="star"
							class="h-4 w-4"
							:class="star <= Math.round(seller.rating) ? 'fill-warning text-warning' : 'text-border'"
						/>
					</div>
					<p class="mt-2 text-sm text-muted-foreground">
						{{ compactNumber(seller.reviewCount) }} verified buyer ratings
					</p>

					<div v-auto-animate class="mt-4 space-y-2">
						<div v-for="row in breakdown" :key="row.stars" class="flex items-center gap-2 text-xs">
							<span class="w-6 shrink-0 text-muted-foreground">{{ row.stars }}★</span>
							<div class="h-2 flex-1 overflow-hidden rounded-full bg-secondary">
								<div class="h-full rounded-full bg-primary" :style="{ width: `${row.percent}%` }" />
							</div>
							<span class="w-10 shrink-0 text-right text-muted-foreground">{{ row.percent }}%</span>
						</div>
					</div>
				</div>

				<div class="rounded-2xl border border-border bg-card p-5">
					<h3 class="text-sm font-bold">Feedback metrics</h3>
					<div class="mt-3 space-y-3">
						<div v-for="metric in metricScores" :key="metric.label">
							<div class="flex items-center justify-between gap-2 text-xs">
								<span class="inline-flex items-center gap-1.5 text-muted-foreground">
									<component :is="metric.icon" class="h-3.5 w-3.5" />
									{{ metric.label }}
								</span>
								<span class="font-semibold">{{ metric.value.toFixed(1) }} / 5</span>
							</div>
							<div class="mt-1.5 h-1.5 overflow-hidden rounded-full bg-secondary">
								<div class="h-full rounded-full bg-chart-3" :style="{ width: `${(metric.value / 5) * 100}%` }" />
							</div>
						</div>
					</div>
				</div>

				<div class="rounded-2xl border border-primary/20 bg-primary/5 p-5 text-sm text-muted-foreground">
					<p class="font-semibold text-foreground">How seller feedback works</p>
					<p class="mt-1">
						Only buyers with a delivered MeNow order can rate a seller. Product reviews are kept separate, so this score reflects packaging, dispatch, and communication.
					</p>
				</div>
			</aside>

			<div class="min-w-0">
				<div class="flex flex-wrap items-end justify-between gap-3">
					<div>
						<p class="text-xs font-semibold uppercase tracking-widest text-primary">Buyer feedback</p>
						<h2 class="mt-1 font-heading text-2xl font-bold tracking-tight">
							What buyers say about {{ seller.name }}
						</h2>
					</div>
					<Select v-model="sort">
						<SelectTrigger class="h-9 w-36 rounded-full text-xs">
							<SelectValue placeholder="Most recent" />
						</SelectTrigger>
						<SelectContent>
							<SelectItem value="recent">Most recent</SelectItem>
							<SelectItem value="highest">Highest rated</SelectItem>
							<SelectItem value="lowest">Lowest rated</SelectItem>
						</SelectContent>
					</Select>
				</div>

				<div class="mt-4 flex flex-col gap-3 rounded-2xl border border-border bg-card p-4 sm:flex-row sm:items-center">
					<div class="relative flex-1">
						<SearchIcon class="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
						<Input
							v-model="search"
							type="search"
							placeholder="Search buyer feedback..."
							class="h-9 rounded-full bg-background pl-9"
						/>
					</div>
					<div v-auto-animate class="flex flex-wrap gap-1.5">
						<button
							v-for="option in ratingOptions"
							:key="option.value"
							type="button"
							class="rounded-full border px-3 py-1.5 text-xs font-medium transition-colors"
							:class="ratingFilter === option.value ? 'border-primary bg-primary/10 text-primary' : 'border-border text-muted-foreground hover:border-primary/40'"
							@click="ratingFilter = option.value"
						>
							{{ option.label }}
						</button>
					</div>
				</div>

				<div v-auto-animate class="mt-4 space-y-3">
					<article
						v-for="review in filteredReviews"
						:key="review.id"
						class="rounded-2xl border border-border bg-card p-5"
					>
						<div class="flex items-start gap-3">
							<div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary text-sm font-bold text-secondary-foreground">
								{{ review.initials }}
							</div>
							<div class="min-w-0 flex-1">
								<div class="flex flex-wrap items-center gap-2">
									<p class="text-sm font-semibold">{{ review.author }}</p>
									<Badge v-if="review.verified" variant="secondary" class="gap-1 rounded-full bg-chart-3/10 px-2 py-0.5 text-[10px] text-chart-3">
										<BadgeCheckIcon class="h-3 w-3" /> Verified purchase
									</Badge>
								</div>
								<div class="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
									<span class="flex gap-0.5">
										<StarIcon
											v-for="star in 5"
											:key="star"
											class="h-3 w-3"
											:class="star <= review.rating ? 'fill-warning text-warning' : 'text-border'"
										/>
									</span>
									<span>{{ review.date }}</span>
									<span>·</span>
									<span class="truncate">{{ review.productName }}</span>
								</div>
							</div>
						</div>

						<h3 class="mt-3 text-sm font-semibold">{{ review.title }}</h3>
						<p class="mt-1 text-sm leading-relaxed text-muted-foreground">{{ review.body }}</p>

						<div class="mt-3 flex items-center gap-3 text-xs text-muted-foreground">
							<span class="inline-flex items-center gap-1">
								<ThumbsUpIcon class="h-3.5 w-3.5" /> Helpful ({{ review.helpful }})
							</span>
						</div>

						<div v-if="review.sellerReply" class="mt-3 rounded-xl border-l-2 border-primary bg-secondary/70 p-3">
							<p class="text-[11px] font-semibold uppercase tracking-wider text-primary">Seller reply</p>
							<p class="mt-1 text-sm text-muted-foreground">{{ review.sellerReply }}</p>
						</div>
					</article>

					<div v-if="filteredReviews.length === 0" class="rounded-2xl border border-dashed border-border bg-card/60 px-6 py-14 text-center">
						<StarIcon class="mx-auto h-8 w-8 text-muted-foreground" />
						<p class="mt-3 font-semibold">No feedback matches these filters</p>
						<p class="mt-1 text-sm text-muted-foreground">Try another rating or clear the search.</p>
					</div>
				</div>
			</div>
		</div>
	</section>
</template>
