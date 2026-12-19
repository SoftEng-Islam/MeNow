<script setup lang="ts">
import { ArrowLeftIcon, PackageSearchIcon } from "lucide-vue-next";
import { orderDate, orderProduct, orderTotal, orders } from "~/lib/orders";
import { tintBgClasses, tintTextClasses } from "~/lib/shoes";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

const route = useRoute();
const router = useRouter();
const toast = useToast();

const orderId = computed(() => String(route.params.id ?? ""));
const order = computed(() => orders.find(o => o.id === orderId.value));

useSeoMeta({ title: computed(() => `Return order ${orderId.value} — MeNow`) });

const reason = ref("");
const resolution = ref<"refund" | "exchange" | "credit">("refund");
const refundMethod = ref<"original" | "credits">("original");
const details = ref("");
const photos = ref<string[]>([]);
const submitting = ref(false);

const reasons = [
	"Wrong size or fit",
	"Item damaged or defective",
	"Not as described",
	"Changed my mind",
	"Received wrong item",
];

const resolutions = [
	{ value: "refund", label: "Refund to original payment" },
	{ value: "exchange", label: "Exchange for another size/style" },
	{ value: "credit", label: "MeNow Credits + 10% bonus" },
] as const;

const refundMethods = [
	{ value: "original", label: "Original payment method" },
	{ value: "credits", label: "MeNow Credits (instant)" },
] as const;

function onPhoto(e: Event) {
	const input = e.target as HTMLInputElement;
	const files = input.files ? [...input.files].slice(0, 4 - photos.value.length) : [];
	photos.value.push(...files.map(f => f.name));
	input.value = "";
}

function removePhoto(i: number) {
	photos.value.splice(i, 1);
}

async function submit() {
	if (!reason.value) {
		toast.add({ title: "Select a reason", color: "error" });
		return;
	}
	submitting.value = true;
	await new Promise(r => setTimeout(r, 800));
	submitting.value = false;
	toast.add({ title: "Return request submitted", description: `Order ${orderId.value} — label emailed within 24h.` });
	await router.push(`/orders/${orderId.value}/refund`);
}
</script>

<template>
	<div class="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:py-12">
		<NuxtLink
			:to="`/orders/${orderId}`"
			class="mb-4 inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-primary"
		>
			<ArrowLeftIcon class="h-3.5 w-3.5" /> Back to order {{ orderId }}
		</NuxtLink>

		<h1 class="font-heading text-2xl font-bold sm:text-3xl">Return or replace</h1>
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
			<!-- items being returned -->
			<Card class="mt-6">
				<CardHeader>
					<CardTitle class="text-base">Items in this return</CardTitle>
				</CardHeader>
				<CardContent>
					<ul class="divide-y divide-border">
						<li v-for="(item, i) in order.items" :key="i" class="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
							<span
								class="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-lg"
								:class="orderProduct(item) ? tintBgClasses[orderProduct(item)!.tint] : 'bg-muted'"
							>
								<HomeShoeVisual
									v-if="orderProduct(item)"
									:tint="orderProduct(item)!.tint"
									:image="orderProduct(item)!.image"
									:class="['h-8 w-8', tintTextClasses[orderProduct(item)!.tint]]"
								/>
							</span>
							<div class="min-w-0 flex-1">
								<p class="truncate text-sm font-medium">{{ orderProduct(item)?.name ?? item.productId }}</p>
								<p class="text-xs text-muted-foreground">
									{{ item.size > 0 ? `EU ${item.size}` : "One size" }} · Qty {{ item.qty }} · ${{ item.price }}
								</p>
							</div>
						</li>
					</ul>
					<p class="mt-3 border-t border-border pt-3 text-sm font-semibold">
						Return value: ${{ orderTotal(order).toFixed(2) }}
					</p>
				</CardContent>
			</Card>

			<!-- form -->
			<Card class="mt-6">
				<CardContent class="space-y-5 p-6">
					<div class="space-y-1.5">
						<Label>Reason for return *</Label>
						<Select v-model="reason">
							<SelectTrigger class="w-full">
								<SelectValue placeholder="Select a reason" />
							</SelectTrigger>
							<SelectContent>
								<SelectItem v-for="r in reasons" :key="r" :value="r">{{ r }}</SelectItem>
							</SelectContent>
						</Select>
					</div>

					<div class="space-y-1.5">
						<Label for="ret-details">Tell us more (optional)</Label>
						<Textarea
							id="ret-details"
							v-model="details"
							rows="3"
							placeholder="Describe the issue — e.g. 'runs a half size small', 'scuffed toe cap'…"
						/>
					</div>

					<div class="space-y-1.5">
						<Label>Photos (optional, up to 4)</Label>
						<div class="flex flex-wrap items-center gap-2">
							<span
								v-for="(p, i) in photos"
								:key="i"
								class="flex items-center gap-1.5 rounded-full border border-border bg-secondary px-3 py-1.5 text-xs"
							>
								{{ p }}
								<button type="button" class="text-muted-foreground hover:text-destructive" @click="removePhoto(i)">×</button>
							</span>
							<label class="flex cursor-pointer items-center gap-1.5 rounded-full border border-dashed border-border px-3 py-1.5 text-xs text-muted-foreground hover:border-primary/50 hover:text-primary">
								<input type="file" accept="image/*" multiple class="hidden" @change="onPhoto">
								+ Add photos
							</label>
						</div>
					</div>

					<div class="space-y-2">
						<Label>How would you like to resolve this?</Label>
						<div class="space-y-2">
							<label
								v-for="r in resolutions"
								:key="r.value"
								class="flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-sm transition-colors"
								:class="resolution === r.value ? 'border-primary bg-primary/8 font-medium' : 'border-border hover:border-primary/40'"
							>
								<input v-model="resolution" type="radio" :value="r.value" class="accent-primary">
								{{ r.label }}
							</label>
						</div>
					</div>

					<div v-if="resolution === 'refund'" class="space-y-1.5">
						<Label>Refund method</Label>
						<Select v-model="refundMethod">
							<SelectTrigger class="w-full">
								<SelectValue />
							</SelectTrigger>
							<SelectContent>
								<SelectItem v-for="m in refundMethods" :key="m.value" :value="m.value">{{ m.label }}</SelectItem>
							</SelectContent>
						</Select>
					</div>

					<div class="flex gap-2 pt-2">
						<Button variant="outline" class="flex-1 rounded-full" @click="router.push(`/orders/${orderId}`)">
							Cancel
						</Button>
						<Button class="flex-1 rounded-full" :disabled="submitting" @click="submit">
							{{ submitting ? "Submitting…" : "Submit return request" }}
						</Button>
					</div>
				</CardContent>
			</Card>
		</template>
	</div>
</template>
