<script setup lang="ts">
import { ArrowLeftIcon, PackageSearchIcon, StarIcon } from "lucide-vue-next";
import { orderDate, orderProduct, orders } from "~/lib/orders";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const route = useRoute();
const router = useRouter();
const toast = useToast();

const orderId = computed(() => String(route.params.id ?? ""));
const order = computed(() => orders.find(o => o.id === orderId.value));

useSeoMeta({ title: computed(() => `Review seller — ${orderId.value} — MeNow`) });

// seller = seller of first order item's product (fallback MeNow)
const sellerName = computed(() => {
	const first = order.value?.items[0];
	return (first && orderProduct(first) ? orderProduct(first)!.seller : null) ?? "MeNow Official";
});

const overall = ref(0);
const hover = ref(0);
const categories = reactive({
	shipping: 0,
	packaging: 0,
	communication: 0,
});
const hoverCat = reactive<Record<string, number>>({});
const comment = ref("");
const recommend = ref<boolean | null>(null);
const submitting = ref(false);

const catMeta = [
	{ key: "shipping", label: "Shipping speed" },
	{ key: "packaging", label: "Packaging" },
	{ key: "communication", label: "Communication" },
] as const;

function starClass(v: number, active: number) {
	return v <= active ? "fill-warning text-warning" : "text-muted-foreground/40";
}

async function submit() {
	if (!overall.value) {
		toast.add({ title: "Please select an overall rating", color: "error" });
		return;
	}
	submitting.value = true;
	await new Promise(r => setTimeout(r, 700));
	submitting.value = false;
	toast.add({ title: "Thanks for your review!", description: `Your feedback for ${sellerName.value} was submitted.` });
	router.push(`/orders/${orderId.value}/track`);
}
</script>

<template>
	<div class="mx-auto max-w-2xl px-4 py-8 sm:px-6 lg:py-12">
		<NuxtLink
			:to="`/orders/${orderId}/track`"
			class="mb-4 inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-primary"
		>
			<ArrowLeftIcon class="h-3.5 w-3.5" /> Back to tracking
		</NuxtLink>

		<h1 class="font-heading text-2xl font-bold sm:text-3xl">Review seller</h1>
		<p class="mt-1 text-sm text-muted-foreground">
			Order {{ orderId }}<template v-if="order"> · placed {{ orderDate(order.placedAt) }}</template>
		</p>

		<!-- not found -->
		<div
			v-if="!order"
			class="mt-8 flex flex-col items-center gap-3 rounded-3xl border border-dashed border-border bg-card/50 px-6 py-16 text-center"
		>
			<PackageSearchIcon class="h-10 w-10 text-muted-foreground/50" />
			<p class="font-medium">Order not found</p>
			<NuxtLink to="/orders">
				<Button variant="outline" size="sm" class="rounded-full">Back to orders</Button>
			</NuxtLink>
		</div>

		<template v-else>
			<!-- seller card -->
			<Card class="mt-6">
				<CardContent class="flex items-center gap-4 p-5">
					<span class="flex size-12 items-center justify-center rounded-full bg-primary/12 font-heading text-lg font-bold text-primary">
						{{ sellerName.charAt(0) }}
					</span>
					<div>
						<p class="font-semibold">{{ sellerName }}</p>
						<p class="text-xs text-muted-foreground">Official storefront on MeNow · 4.8 ★ (2.3k ratings)</p>
					</div>
				</CardContent>
			</Card>

			<!-- form -->
			<Card class="mt-6">
				<CardContent class="space-y-6 p-6">
					<!-- overall rating -->
					<div class="space-y-2">
						<Label>Overall rating *</Label>
						<div class="flex items-center gap-1">
							<button
								v-for="v in 5"
								:key="v"
								type="button"
								class="p-0.5 transition-transform hover:scale-110"
								:aria-label="`${v} star${v > 1 ? 's' : ''}`"
								@mouseenter="hover = v"
								@mouseleave="hover = 0"
								@click="overall = v"
							>
								<StarIcon class="h-8 w-8" :class="starClass(v, hover || overall)" />
							</button>
							<span class="ml-2 text-sm text-muted-foreground">
								{{ ["", "Poor", "Fair", "Good", "Very good", "Excellent"][hover || overall] }}
							</span>
						</div>
					</div>

					<!-- category ratings -->
					<div class="space-y-3">
						<Label>Rate each aspect</Label>
						<div v-for="c in catMeta" :key="c.key" class="flex items-center justify-between gap-4">
							<span class="text-sm">{{ c.label }}</span>
							<div class="flex items-center gap-0.5">
								<button
									v-for="v in 5"
									:key="v"
									type="button"
									class="p-0.5"
									@mouseenter="hoverCat[c.key] = v"
									@mouseleave="hoverCat[c.key] = 0"
									@click="categories[c.key] = v"
								>
									<StarIcon class="h-5 w-5" :class="starClass(v, hoverCat[c.key] || categories[c.key])" />
								</button>
							</div>
						</div>
					</div>

					<!-- recommend -->
					<div class="space-y-2">
						<Label>Would you buy from this seller again?</Label>
						<div class="flex gap-2">
							<button
								v-for="opt in ([true, false] as const)"
								:key="String(opt)"
								type="button"
								class="flex-1 rounded-xl border px-4 py-2.5 text-sm font-medium transition-colors"
								:class="recommend === opt ? 'border-primary bg-primary/8 text-primary' : 'border-border text-muted-foreground hover:border-primary/40'"
								@click="recommend = opt"
							>
								{{ opt ? "Yes, definitely" : "Not this time" }}
							</button>
						</div>
					</div>

					<!-- comment -->
					<div class="space-y-1.5">
						<Label for="rev-comment">Write your review</Label>
						<Textarea
							id="rev-comment"
							v-model="comment"
							rows="4"
							placeholder="How was your experience with this seller? Shipping, packaging, communication…"
						/>
						<p class="text-xs text-muted-foreground">Your review will be public and help other shoppers.</p>
					</div>

					<div class="flex gap-2 pt-2">
						<Button variant="outline" class="flex-1 rounded-full" @click="router.push(`/orders/${orderId}/track`)">
							Cancel
						</Button>
						<Button class="flex-1 rounded-full" :disabled="submitting" @click="submit">
							{{ submitting ? "Submitting…" : "Submit review" }}
						</Button>
					</div>
				</CardContent>
			</Card>
		</template>
	</div>
</template>
