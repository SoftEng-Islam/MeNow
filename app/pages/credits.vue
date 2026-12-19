<script setup lang="ts">
import { CoinsIcon, InfoIcon, TrendingDownIcon, TrendingUpIcon, WalletIcon } from "lucide-vue-next";
import {
	creditBalance,
	creditTotals,
	creditTransactions,
	creditTxDate,
	creditTxMeta,
} from "~/lib/credits";
import { Badge } from "@/components/ui/badge";

useSeoMeta({ title: "MeNow Credits — MeNow" });
</script>

<template>
	<div class="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-12">
		<div class="grid gap-8 lg:grid-cols-[224px_minmax(0,1fr)]">
			<AccountSidebar />
			<div class="min-w-0">
				<h1 class="font-heading text-2xl font-bold sm:text-3xl">MeNow Credits</h1>
				<p class="mt-1 text-sm text-muted-foreground">
					Your store credit balance — earned on every order, refundable, never expires within 12 months.
				</p>

				<!-- balance + stats -->
				<div class="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
					<div class="rounded-2xl border border-primary/30 bg-primary/10 p-5">
						<p class="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
							<WalletIcon class="h-3.5 w-3.5" /> Available balance
						</p>
						<p class="mt-2 font-heading text-3xl font-bold">${{ creditBalance.toFixed(2) }}</p>
						<p class="mt-1 text-xs text-muted-foreground">Applied automatically at checkout</p>
					</div>
					<div class="rounded-2xl border border-border bg-card p-5">
						<p class="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
							<TrendingUpIcon class="h-3.5 w-3.5 text-chart-3" /> Total earned
						</p>
						<p class="mt-2 font-heading text-2xl font-bold text-chart-3">${{ creditTotals.earned.toFixed(2) }}</p>
						<p class="mt-1 text-xs text-muted-foreground">5% back on eligible orders</p>
					</div>
					<div class="rounded-2xl border border-border bg-card p-5">
						<p class="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
							<TrendingDownIcon class="h-3.5 w-3.5 text-muted-foreground" /> Total spent
						</p>
						<p class="mt-2 font-heading text-2xl font-bold">${{ creditTotals.spent.toFixed(2) }}</p>
						<p class="mt-1 text-xs text-muted-foreground">Redeemed at checkout</p>
					</div>
					<div class="rounded-2xl border border-border bg-card p-5">
						<p class="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
							<CoinsIcon class="h-3.5 w-3.5 text-primary" /> Earn rate
						</p>
						<p class="mt-2 font-heading text-2xl font-bold">5%</p>
						<p class="mt-1 text-xs text-muted-foreground">on every paid order</p>
					</div>
				</div>

				<!-- how it works -->
				<div class="mt-6 flex items-start gap-3 rounded-2xl border border-border bg-secondary/60 p-4 text-sm text-muted-foreground">
					<InfoIcon class="mt-0.5 h-4 w-4 shrink-0 text-primary" />
					<p>
						Credits are issued as order refunds, loyalty rewards, and goodwill adjustments.
						They apply automatically at checkout before your payment method — no code needed.
					</p>
				</div>

				<!-- transactions -->
				<div class="mt-8 overflow-hidden rounded-2xl border border-border bg-card">
					<div class="flex items-center justify-between border-b border-border px-5 py-4">
						<h2 class="font-heading text-base font-bold">Transaction history</h2>
						<span class="text-xs text-muted-foreground">{{ creditTransactions.length }} entries</span>
					</div>

					<div class="overflow-x-auto">
						<table class="w-full min-w-[640px] text-sm">
							<thead>
								<tr class="border-b border-border text-left text-xs uppercase tracking-wider text-muted-foreground">
									<th class="px-5 py-3 font-medium">Date</th>
									<th class="px-5 py-3 font-medium">Description</th>
									<th class="px-5 py-3 font-medium">Order</th>
									<th class="px-5 py-3 font-medium">Type</th>
									<th class="px-5 py-3 text-right font-medium">Amount</th>
									<th class="px-5 py-3 text-right font-medium">Balance</th>
								</tr>
							</thead>
							<tbody v-auto-animate>
								<tr
									v-for="tx in creditTransactions"
									:key="tx.id"
									class="border-b border-border/60 last:border-0 transition-colors hover:bg-accent/50"
								>
									<td class="whitespace-nowrap px-5 py-3.5 text-muted-foreground">
										{{ creditTxDate(tx.date) }}
									</td>
									<td class="px-5 py-3.5 font-medium">{{ tx.description }}</td>
									<td class="px-5 py-3.5">
										<NuxtLink
											v-if="tx.orderId"
											to="/orders"
											class="text-primary hover:underline"
										>
											{{ tx.orderId }}
										</NuxtLink>
										<span v-else class="text-muted-foreground">—</span>
									</td>
									<td class="px-5 py-3.5">
										<Badge variant="secondary" class="rounded-full px-2.5 py-0.5 text-[11px] font-medium" :class="creditTxMeta[tx.type].class">
											{{ creditTxMeta[tx.type].label }}
										</Badge>
									</td>
									<td
										class="px-5 py-3.5 text-right font-semibold"
										:class="tx.amount > 0 ? 'text-chart-3' : 'text-muted-foreground'"
									>
										{{ tx.amount > 0 ? "+" : "" }}${{ tx.amount.toFixed(2) }}
									</td>
									<td class="px-5 py-3.5 text-right text-muted-foreground">
										${{ tx.balanceAfter.toFixed(2) }}
									</td>
								</tr>
							</tbody>
						</table>
					</div>
				</div>
			</div>
		</div>
	</div>
</template>
