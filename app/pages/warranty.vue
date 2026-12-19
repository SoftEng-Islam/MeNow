<script setup lang="ts">
import {
	CircleCheckIcon,
	ClockIcon,
	PackageSearchIcon,
	PlusIcon,
	ShieldCheckIcon,
	XCircleIcon,
} from "lucide-vue-next";
import { orders, orderDate, orderProduct, orderTotal } from "~/lib/orders";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import type { Component } from "vue";

useSeoMeta({ title: "Warranty Claims — MeNow" });

interface WarrantyClaim {
	id: string;
	orderId: string;
	productName: string;
	issue: string;
	status: "approved" | "in-review" | "rejected" | "resolved";
	filedAt: string;
	resolution?: string;
}

const claims = ref<WarrantyClaim[]>([
	{
		id: "WC-10293",
		orderId: "MEN-89980",
		productName: "CloudCourt Low",
		issue: "Sole separating after 3 weeks",
		status: "resolved",
		filedAt: "2026-12-08",
		resolution: "Replacement pair shipped free of charge",
	},
	{
		id: "WC-10417",
		orderId: "MEN-90412",
		productName: "AeroKnit Runner",
		issue: "Laces fraying at aglets",
		status: "in-review",
		filedAt: "2026-12-16",
	},
]);

const statusMeta: Record<WarrantyClaim["status"], { label: string; icon: Component; class: string }> = {
	approved: { label: "Approved", icon: CircleCheckIcon, class: "bg-chart-3/15 text-chart-3" },
	"in-review": { label: "In review", icon: ClockIcon, class: "bg-primary/12 text-primary" },
	resolved: { label: "Resolved", icon: CircleCheckIcon, class: "bg-chart-3/15 text-chart-3" },
	rejected: { label: "Rejected", icon: XCircleIcon, class: "bg-destructive/12 text-destructive" },
};

// delivered orders eligible for claims
const eligibleOrders = computed(() => orders.filter(o => o.status === "delivered"));

const dialogOpen = ref(false);
const form = reactive({ orderId: "", issue: "", details: "" });
const toast = useToast();

const issues = [
	"Defective material",
	"Sole separation",
	"Stitching came undone",
	"Hardware broke",
	"Waterproofing failed",
	"Other",
];

function openClaim() {
	form.orderId = eligibleOrders.value[0]?.id ?? "";
	form.issue = "";
	form.details = "";
	dialogOpen.value = true;
}

function submit() {
	if (!form.orderId || !form.issue) {
		toast.add({ title: "Select an order and issue type", color: "error" });
		return;
	}
	const order = orders.find(o => o.id === form.orderId);
	const productName = order?.items[0] ? (orderProduct(order.items[0])?.name ?? order.items[0].productId) : "Item";
	claims.value.unshift({
		id: `WC-${Math.floor(10000 + Math.random() * 89999)}`,
		orderId: form.orderId,
		productName,
		issue: form.issue,
		status: "in-review",
		filedAt: new Date().toISOString().slice(0, 10),
	});
	dialogOpen.value = false;
	toast.add({ title: "Claim submitted", description: "We'll review it within 2 business days." });
}
</script>

<template>
	<div class="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:py-12">
		<div class="flex flex-wrap items-center justify-between gap-3">
			<div>
				<h1 class="font-heading text-2xl font-bold sm:text-3xl">Warranty Claims</h1>
				<p class="mt-1 text-sm text-muted-foreground">
					{{ claims.length }} claim{{ claims.length === 1 ? "" : "s" }} · 12-month MeNow warranty on all footwear
				</p>
			</div>
			<Button class="rounded-full" :disabled="!eligibleOrders.length" @click="openClaim">
				<PlusIcon class="mr-1.5 h-4 w-4" /> File a claim
			</Button>
		</div>

		<div class="mt-6 grid gap-8 lg:grid-cols-[224px_1fr]">
			<AccountSidebar />

			<div class="min-w-0 space-y-4">
				<!-- warranty info -->
				<Card class="border-primary/25 bg-primary/8">
					<CardContent class="flex items-start gap-3 p-5">
						<ShieldCheckIcon class="mt-0.5 h-5 w-5 shrink-0 text-primary" />
						<div class="text-sm">
							<p class="font-semibold">Covered for 12 months</p>
							<p class="mt-0.5 text-muted-foreground">
								Manufacturing defects, sole separation and material failures are covered. Normal wear, cosmetic damage and loss aren't.
							</p>
						</div>
					</CardContent>
				</Card>

				<!-- claims list -->
				<div v-if="claims.length" class="space-y-3">
					<Card v-for="c in claims" :key="c.id" class="transition-colors hover:border-primary/30">
						<CardContent class="flex flex-col gap-3 p-5 sm:flex-row sm:items-center">
							<div class="min-w-0 flex-1">
								<div class="flex flex-wrap items-center gap-2">
									<span class="font-mono text-xs text-muted-foreground">{{ c.id }}</span>
									<Badge variant="secondary" class="gap-1 rounded-full px-2.5 py-0.5 text-[10px]" :class="statusMeta[c.status].class">
										<component :is="statusMeta[c.status].icon" class="h-3 w-3" />
										{{ statusMeta[c.status].label }}
									</Badge>
								</div>
								<p class="mt-1.5 text-sm font-semibold">{{ c.productName }}</p>
								<p class="text-xs text-muted-foreground">{{ c.issue }}</p>
								<p v-if="c.resolution" class="mt-1.5 flex items-center gap-1 text-xs text-chart-3">
									<CircleCheckIcon class="h-3.5 w-3.5" /> {{ c.resolution }}
								</p>
							</div>
							<div class="flex shrink-0 items-center gap-4 text-xs text-muted-foreground">
								<NuxtLink :to="`/orders/${c.orderId}`" class="font-medium text-primary hover:underline">
									Order {{ c.orderId }}
								</NuxtLink>
								<span>Filed {{ c.filedAt }}</span>
							</div>
						</CardContent>
					</Card>
				</div>

				<!-- empty state -->
				<div
					v-else
					class="flex flex-col items-center gap-3 rounded-3xl border border-dashed border-border bg-card/50 px-6 py-16 text-center"
				>
					<ShieldCheckIcon class="h-10 w-10 text-muted-foreground/50" />
					<p class="font-medium">No warranty claims</p>
					<p class="max-w-sm text-sm text-muted-foreground">
						Something wrong with a recent purchase? File a claim and we'll take care of it.
					</p>
					<Button class="rounded-full" :disabled="!eligibleOrders.length" @click="openClaim">
						<PlusIcon class="mr-1.5 h-4 w-4" /> File a claim
					</Button>
				</div>
			</div>
		</div>

		<!-- claim dialog -->
		<Dialog v-model:open="dialogOpen">
			<DialogContent class="max-w-lg">
				<DialogHeader>
					<DialogTitle>File a warranty claim</DialogTitle>
					<DialogDescription>
						Claims must be for delivered orders within the 12-month warranty period.
					</DialogDescription>
				</DialogHeader>
				<form class="space-y-4" @submit.prevent="submit">
					<div class="space-y-1.5">
						<Label>Order *</Label>
						<Select v-model="form.orderId">
							<SelectTrigger class="w-full">
								<SelectValue placeholder="Select an order" />
							</SelectTrigger>
							<SelectContent>
								<SelectItem v-for="o in eligibleOrders" :key="o.id" :value="o.id">
									{{ o.id }} · {{ orderDate(o.placedAt) }} · ${{ orderTotal(o).toFixed(0) }}
								</SelectItem>
							</SelectContent>
						</Select>
						<p v-if="!eligibleOrders.length" class="flex items-center gap-1 text-xs text-muted-foreground">
							<PackageSearchIcon class="h-3 w-3" /> No delivered orders eligible yet.
						</p>
					</div>
					<div class="space-y-1.5">
						<Label>Issue type *</Label>
						<Select v-model="form.issue">
							<SelectTrigger class="w-full">
								<SelectValue placeholder="What's the problem?" />
							</SelectTrigger>
							<SelectContent>
								<SelectItem v-for="i in issues" :key="i" :value="i">{{ i }}</SelectItem>
							</SelectContent>
						</Select>
					</div>
					<div class="space-y-1.5">
						<Label for="wc-details">Describe the issue</Label>
						<Textarea
							id="wc-details"
							v-model="form.details"
							rows="3"
							placeholder="When did it happen? Any photos or videos help speed up review."
						/>
					</div>
					<DialogFooter>
						<Button type="button" variant="outline" class="rounded-full" @click="dialogOpen = false">
							Cancel
						</Button>
						<Button type="submit" class="rounded-full" :disabled="!eligibleOrders.length">
							Submit claim
						</Button>
					</DialogFooter>
				</form>
			</DialogContent>
		</Dialog>
	</div>
</template>
