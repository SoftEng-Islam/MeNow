<script setup lang="ts">
import {
	ArrowRightIcon,
	CakeIcon,
	GiftIcon,
	HeartHandshakeIcon,
	MoonStarIcon,
	PartyPopperIcon,
	SearchIcon,
	SnowflakeIcon,
	SparklesIcon,
	TicketIcon,
} from "lucide-vue-next";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "@/components/ui/accordion";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import type { Component } from "vue";

useSeoMeta({ title: "Gift Cards — MeNow" });

interface GiftCard {
	code: string;
	balance: number;
	expires: string;
}

const cards = ref<GiftCard[]>([
	{ code: "MENOW-GC-8XK2P", balance: 50, expires: "2027-06-30" },
	{ code: "MENOW-GC-3QW9L", balance: 0, expires: "2026-11-15" },
]);

// occasion categories
const occasions = [
	{ id: "christmas", label: "Christmas", icon: SnowflakeIcon, blurb: "Holiday cheer, delivered" },
	{ id: "any", label: "Any Occasion", icon: SparklesIcon, blurb: "Because every day counts" },
	{ id: "menow", label: "MeNow Gift Card", icon: GiftIcon, blurb: "The classic, always right" },
	{ id: "ramadan", label: "Ramadan", icon: MoonStarIcon, blurb: "Eid-ready gifting" },
	{ id: "congrats", label: "Congratulations", icon: PartyPopperIcon, blurb: "For the wins big and small" },
	{ id: "thanks", label: "Thank you & gratitude", icon: HeartHandshakeIcon, blurb: "Say it with style" },
	{ id: "anniversary", label: "Anniversary", icon: CakeIcon, blurb: "Years of great taste" },
] as { id: string; label: string; icon: Component; blurb: string }[];

const search = ref("");
const filteredOccasions = computed(() => {
	const q = search.value.trim().toLowerCase();
	if (!q) return occasions;
	return occasions.filter(o => o.label.toLowerCase().includes(q) || o.blurb.toLowerCase().includes(q));
});

const AMOUNTS = [25, 50, 100, 200, 500];
const CUSTOM_MIN = 10;
const CUSTOM_MAX = 1000;

const buyOpen = ref(false);
const selectedOccasion = ref<string | null>(null);
const amount = ref(50);
const customAmount = ref<number | null>(null);
const recipientName = ref("");
const recipientEmail = ref("");
const senderName = ref("");
const message = ref("");
const delivery = ref<"email" | "link">("email");
const toast = useToast();

const effectiveAmount = computed(() =>
	customAmount.value && customAmount.value >= CUSTOM_MIN && customAmount.value <= CUSTOM_MAX
		? customAmount.value
		: amount.value,
);

const totalBalance = computed(() => cards.value.reduce((s, c) => s + c.balance, 0));
const activeCards = computed(() => cards.value.filter(c => c.balance > 0));

function formatCode(code: string) {
	return code.replace(/(.{5})(?=.)/g, "$1 ");
}

async function copyCode(code: string) {
	try {
		await navigator.clipboard.writeText(code);
		toast.add({ title: "Code copied", description: code });
	} catch {
		toast.add({ title: "Copy failed", color: "error" });
	}
}

function openBuy(occasionId?: string) {
	selectedOccasion.value = occasionId ?? null;
	buyOpen.value = true;
}

function buy() {
	if (!recipientEmail.value && delivery.value === "email") {
		toast.add({ title: "Enter the recipient's email", color: "error" });
		return;
	}
	const code = `MENOW-GC-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
	cards.value.unshift({ code, balance: effectiveAmount.value, expires: "2027-12-31" });
	buyOpen.value = false;
	toast.add({
		title: "Gift card purchased",
		description: `$${effectiveAmount.value} card ${delivery.value === "email" ? `sent to ${recipientEmail.value}` : "ready to share"}.`,
	});
}

// deep-link: /gift-cards?occasion=ramadan opens the buy dialog for that design
const route = useRoute();
onMounted(() => {
	const occ = route.query.occasion as string | undefined;
	if (occ && occasions.some(o => o.id === occ)) openBuy(occ);
});

const faqs = [
	{
		q: "What is a MeNow Gift card?",
		a: "A MeNow Gift card is a prepaid voucher you can use to shop for any footwear, accessories or care products across the entire MeNow platform — online and in the app.",
	},
	{
		q: "How will the MeNow gift card be delivered?",
		a: "Your gift card is delivered instantly by email with a unique code, or as a shareable link you can send via WhatsApp, SMS or any messaging app. The recipient redeems it at checkout.",
	},
	{
		q: "How long is the gift card valid for?",
		a: "MeNow Gift cards are valid for 24 months from the date of purchase. Any unused balance can be checked anytime from your account's Gift Cards page.",
	},
];
</script>

<template>
	<div>
		<!-- ============ HERO ============ -->
		<section class="relative overflow-hidden border-b border-border bg-secondary/40">
			<div class="mx-auto grid max-w-7xl gap-8 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:items-center lg:py-20">
				<!-- copy -->
				<div>
					<p class="mb-3 inline-flex items-center gap-1.5 rounded-full bg-primary/12 px-3 py-1 text-xs font-semibold text-primary">
						<GiftIcon class="h-3.5 w-3.5" /> MeNow Gift Cards
					</p>
					<h1 class="font-heading text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
						One gift, <span class="text-primary">countless choices</span>
					</h1>
					<p class="mt-3 max-w-md text-muted-foreground">
						Redeemable across all MeNow platform — footwear, accessories and care essentials.
					</p>

					<!-- search + actions -->
					<div class="mt-6 flex max-w-lg flex-col gap-3 sm:flex-row">
						<div class="relative flex-1">
							<SearchIcon class="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
							<Input
								v-model="search"
								placeholder="Shop by category — try “Christmas” or “Thank you”"
								class="h-11 rounded-full border-border bg-card pl-9"
							>
							</Input>
						</div>
						<Button class="h-11 shrink-0 rounded-full" @click="document.getElementById('redeem-card')?.scrollIntoView({ behavior: 'smooth' })">
							<TicketIcon class="mr-1.5 h-4 w-4" /> Redeem gift card
						</Button>
						<NuxtLink to="/past-orders">
							<Button variant="outline" class="h-11 shrink-0 rounded-full">
								View past orders
							</Button>
						</NuxtLink>
					</div>
				</div>

				<!-- hero visual: gift card stack -->
				<div class="relative hidden justify-center lg:flex" aria-hidden="true">
					<div class="relative h-64 w-80">
						<!-- back card -->
						<div class="absolute inset-x-4 top-8 h-40 rotate-[-6deg] rounded-2xl border border-border bg-card shadow-md" />
						<!-- mid card -->
						<div class="absolute inset-x-6 top-4 h-40 rotate-[4deg] rounded-2xl border border-border bg-card shadow-md" />
						<!-- front card -->
						<div class="absolute inset-x-8 top-0 flex h-44 flex-col justify-between rounded-2xl bg-primary p-5 text-primary-foreground shadow-xl">
							<div class="flex items-center justify-between">
								<span class="font-heading text-sm font-bold">MeNow</span>
								<GiftIcon class="h-5 w-5" />
							</div>
							<div>
								<p class="text-[10px] uppercase tracking-widest opacity-80">Gift Card</p>
								<p class="mt-1 font-heading text-xl font-bold">One gift,</p>
								<p class="font-heading text-xl font-bold">countless choices</p>
							</div>
							<div class="flex items-end justify-between">
								<span class="font-mono text-[10px] opacity-80">MENOW-GC-•••••</span>
								<span class="text-[10px] font-semibold">$50+</span>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>

		<!-- ============ OCCASION CATEGORIES ============ -->
		<section class="mx-auto max-w-7xl px-4 py-12 sm:px-6">
			<div class="flex items-end justify-between">
				<h2 class="font-heading text-xl font-bold sm:text-2xl">Shop by occasion</h2>
				<p class="text-sm text-muted-foreground">{{ filteredOccasions.length }} categories</p>
			</div>

			<div class="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
				<button
					v-for="o in filteredOccasions"
					:key="o.id"
					type="button"
					class="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card text-center transition-all hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-md"
					@click="openBuy(o.id)"
				>
					<span class="block h-28 w-full overflow-hidden border-b border-border/60 p-2 transition-colors group-hover:bg-primary/5">
						<GiftCardArt :occasion="o.id" class="h-full w-full" />
					</span>
					<span class="flex flex-1 flex-col items-center gap-1 px-3 py-4">
						<span class="text-sm font-bold">{{ o.label }}</span>
						<span class="text-xs text-muted-foreground">{{ o.blurb }}</span>
					</span>
				</button>

				<!-- view all -->
				<NuxtLink
					to="/gift-cards/categories"
					class="group flex flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-border p-6 text-center transition-colors hover:border-primary/50"
				>
					<ArrowRightIcon class="h-6 w-6 text-primary transition-transform group-hover:translate-x-1" />
					<span class="text-sm font-bold text-primary">View all categories</span>
				</NuxtLink>
			</div>

			<p v-if="!filteredOccasions.length" class="mt-6 text-center text-sm text-muted-foreground">
				No categories match “{{ search }}” — try another keyword.
			</p>
		</section>

		<!-- ============ MY CARDS ============ -->
		<section class="border-t border-border bg-secondary/30">
			<div class="mx-auto max-w-7xl px-4 py-12 sm:px-6">
				<div class="min-w-0 space-y-6">
						<div class="flex flex-wrap items-center justify-between gap-3">
							<div>
								<h2 class="font-heading text-xl font-bold">My gift cards</h2>
								<p class="mt-0.5 text-sm text-muted-foreground">
									{{ activeCards.length }} active · Balance ${{ totalBalance.toFixed(2) }}
								</p>
							</div>
							<Button variant="outline" class="rounded-full" @click="openBuy()">
								<GiftIcon class="mr-1.5 h-4 w-4" /> Buy another
							</Button>
						</div>

						<div v-if="cards.length" class="grid gap-4 sm:grid-cols-2">
							<Card
								v-for="c in cards"
								:key="c.code"
								class="relative overflow-hidden transition-colors hover:border-primary/40"
								:class="c.balance === 0 ? 'opacity-60' : ''"
							>
								<div class="h-1.5 w-full bg-primary/60" />
								<CardContent class="p-5">
									<div class="flex items-start justify-between">
										<div>
											<p class="font-heading text-lg font-bold">${{ c.balance.toFixed(2) }}</p>
											<p class="text-xs text-muted-foreground">Balance</p>
										</div>
										<Badge v-if="c.balance === 0" variant="secondary" class="text-[10px]">Used up</Badge>
										<GiftIcon v-else class="h-5 w-5 text-primary" />
									</div>
									<button
										type="button"
										class="mt-3 font-mono text-sm tracking-wider text-foreground/80 hover:text-primary"
										title="Click to copy"
										@click="copyCode(c.code)"
									>
										{{ formatCode(c.code) }}
									</button>
									<p class="mt-2 text-[11px] text-muted-foreground">Expires {{ c.expires }}</p>
								</CardContent>
							</Card>
						</div>
						<div
							v-else
							class="flex flex-col items-center gap-3 rounded-3xl border border-dashed border-border bg-card/50 px-6 py-14 text-center"
						>
							<GiftIcon class="h-10 w-10 text-muted-foreground/50" />
							<p class="font-medium">No gift cards yet</p>
							<Button class="rounded-full" @click="openBuy()">Buy a gift card</Button>
						</div>

						<!-- redeem -->
						<Card id="redeem-card">
							<CardHeader>
								<CardTitle class="flex items-center gap-2 text-base">
									<TicketIcon class="h-4 w-4 text-primary" /> Have a gift card code?
								</CardTitle>
							</CardHeader>
							<CardContent>
								<form
									class="flex flex-col gap-3 sm:flex-row"
									@submit.prevent="toast.add({ title: 'Code applied', description: 'Balance will be available at checkout.' })"
								>
									<Input placeholder="Enter code e.g. MENOW-GC-XXXXX" class="font-mono sm:max-w-xs" />
									<Button type="submit" variant="outline" class="rounded-full sm:w-auto">Redeem</Button>
								</form>
							</CardContent>
						</Card>
				</div>
			</div>
		</section>

		<!-- ============ FAQ ============ -->
		<section class="mx-auto max-w-3xl px-4 py-14 sm:px-6">
			<h2 class="text-center font-heading text-xl font-bold sm:text-2xl">Frequently asked questions</h2>
			<Accordion type="single" collapsible class="mt-6">
				<AccordionItem v-for="(f, i) in faqs" :key="i" :value="`faq-${i}`">
					<AccordionTrigger class="text-sm font-medium">{{ f.q }}</AccordionTrigger>
					<AccordionContent class="text-sm text-muted-foreground">
						{{ f.a }}
					</AccordionContent>
				</AccordionItem>
			</Accordion>
		</section>

		<!-- ============ BUY DIALOG ============ -->
		<Dialog v-model:open="buyOpen">
			<DialogContent class="max-w-lg">
				<DialogHeader>
					<DialogTitle>
						Buy a gift card<template v-if="selectedOccasion"> — {{ occasions.find(o => o.id === selectedOccasion)?.label }}</template>
					</DialogTitle>
					<DialogDescription>Delivered by email or shareable link. Valid for 24 months.</DialogDescription>
				</DialogHeader>
				<form class="space-y-5" @submit.prevent="buy">
					<div class="space-y-2">
						<Label>Amount</Label>
						<div class="grid grid-cols-5 gap-2">
							<button
								v-for="a in AMOUNTS"
								:key="a"
								type="button"
								class="rounded-xl border py-2.5 text-sm font-semibold transition-colors"
								:class="customAmount === null && amount === a ? 'border-primary bg-primary/8 text-primary' : 'border-border text-muted-foreground hover:border-primary/40'"
								@click="amount = a; customAmount = null"
							>
								${{ a }}
							</button>
						</div>
						<div class="flex items-center gap-2">
							<span class="text-sm text-muted-foreground">Custom</span>
							<Input
								v-model.number="customAmount"
								type="number"
								:min="CUSTOM_MIN"
								:max="CUSTOM_MAX"
								placeholder="10 – 1000"
								class="h-9 w-32"
							/>
						</div>
					</div>

					<div class="grid gap-4 sm:grid-cols-2">
						<div class="space-y-1.5">
							<Label for="gc-name">Recipient name</Label>
							<Input id="gc-name" v-model="recipientName" placeholder="Their name" />
						</div>
						<div class="space-y-1.5">
							<Label for="gc-email">Recipient email *</Label>
							<Input id="gc-email" v-model="recipientEmail" type="email" placeholder="name@email.com" />
						</div>
						<div class="space-y-1.5">
							<Label for="gc-sender">From (your name)</Label>
							<Input id="gc-sender" v-model="senderName" placeholder="Your name" />
						</div>
						<div class="space-y-1.5">
							<Label>Delivery</Label>
							<div class="flex gap-2">
								<button
									v-for="d in ([['email', 'Email'], ['link', 'Share link']] as const)"
									:key="d[0]"
									type="button"
									class="flex-1 rounded-xl border px-3 py-2 text-sm font-medium transition-colors"
									:class="delivery === d[0] ? 'border-primary bg-primary/8 text-primary' : 'border-border text-muted-foreground'"
									@click="delivery = d[0]"
								>
									{{ d[1] }}
								</button>
							</div>
						</div>
					</div>

					<div class="space-y-1.5">
						<Label for="gc-msg">Message (optional)</Label>
						<Input id="gc-msg" v-model="message" placeholder="Happy birthday!" />
					</div>

					<div class="flex items-center justify-between rounded-xl bg-secondary px-4 py-3 text-sm">
						<span class="text-muted-foreground">Total</span>
						<span class="font-bold">${{ effectiveAmount.toFixed(2) }}</span>
					</div>

					<DialogFooter>
						<Button type="button" variant="outline" class="rounded-full" @click="buyOpen = false">
							Cancel
						</Button>
						<Button type="submit" class="rounded-full">Purchase ${{ effectiveAmount }}</Button>
					</DialogFooter>
				</form>
			</DialogContent>
		</Dialog>
	</div>
</template>
