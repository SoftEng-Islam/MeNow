<script setup lang="ts">
import { CalendarClockIcon, ShieldCheckIcon, SparklesIcon } from "lucide-vue-next";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { money, roundMoney } from "~/lib/checkout";

defineProps<{ error?: string }>();

const checkout = useCheckoutStore();

function monthlyFor(plan: { months: number; apr: number }) {
        return roundMoney((checkout.total * (1 + plan.apr / 100)) / plan.months);
}
</script>

<template>
        <div class="grid gap-3">
                <div class="flex flex-wrap items-center justify-between gap-2">
                        <p class="flex items-center gap-2 text-sm font-semibold">
                                <CalendarClockIcon class="h-4 w-4 text-primary" />
                                Split your order
                        </p>
                        <Badge variant="secondary" class="gap-1 rounded-full bg-chart-3/15 px-2.5 py-0.5 text-chart-3">
                                <SparklesIcon class="h-3 w-3" /> 0% APR available
                        </Badge>
                </div>

                <div v-auto-animate class="grid gap-2 sm:grid-cols-3">
                        <button
                                v-for="plan in checkout.installmentPlans"
                                :key="plan.months"
                                type="button"
                                :class="
                                        cn(
                                                'rounded-xl border p-3 text-start transition-colors',
                                                checkout.draft.installmentMonths === plan.months
                                                        ? 'border-primary bg-primary/10 ring-1 ring-primary'
                                                        : 'border-border bg-background hover:border-primary/40',
                                        )
                                "
                                @click="checkout.draft.installmentMonths = plan.months"
                        >
                                <p class="text-sm font-semibold">{{ plan.months }} months</p>
                                <p class="mt-1 font-heading text-base font-bold">{{ money(monthlyFor(plan)) }}<span class="text-xs font-medium text-muted-foreground">/mo</span></p>
                                <p class="mt-0.5 text-[11px] text-muted-foreground">
                                        {{ plan.apr === 0 ? "0% APR" : `${plan.apr}% APR` }}
                                </p>
                        </button>
                </div>

                <p class="rounded-xl bg-primary/10 px-4 py-3 text-xs text-primary">
                        You’ll pay {{ money(checkout.installmentMonthly) }} today and the rest over
                        {{ checkout.draft.installmentMonths }} months. A soft eligibility check won’t affect your credit score.
                </p>

                <p class="flex items-center gap-1.5 text-[11px] text-muted-foreground">
                        <ShieldCheckIcon class="h-3.5 w-3.5 text-chart-3" />
                        Powered by MeNow Pay Later · subject to approval at checkout.
                </p>

                <div v-auto-animate>
                        <p v-if="error" class="text-xs text-destructive">{{ error }}</p>
                </div>
        </div>
</template>
