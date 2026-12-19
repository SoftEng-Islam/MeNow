<script setup lang="ts">
import { ArrowLeftIcon, LockIcon, ShieldCheckIcon } from "lucide-vue-next";
import logo from "~/assets/images/menow-logo.svg";
import { cn } from "@/lib/utils";
import type { CheckoutStep } from "~/stores/checkout";

const checkout = useCheckoutStore();

const steps: { id: CheckoutStep; label: string }[] = [
        { id: "shipping", label: "Shipping" },
        { id: "payment", label: "Payment" },
        { id: "review", label: "Review" },
];

const activeIndex = computed(() => steps.findIndex(s => s.id === checkout.step));

function goTo(step: CheckoutStep, index: number) {
        if (index <= activeIndex.value) checkout.setStep(step);
}
</script>

<template>
        <header class="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md">
                <div class="mx-auto max-w-7xl px-4 sm:px-6">
                        <div class="flex h-16 items-center gap-3">
                                <NuxtLink to="/" class="flex shrink-0 items-center" aria-label="MeNow home">
                                        <img :src="logo" alt="MeNow" class="h-8 w-auto" >
                                </NuxtLink>

                                <span class="hidden items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary sm:inline-flex">
                                        <LockIcon class="h-3.5 w-3.5" />
                                        Secure Checkout
                                </span>

                                <div class="ml-auto flex items-center gap-3">
                                        <span class="hidden items-center gap-1.5 text-xs text-muted-foreground md:flex">
                                                <ShieldCheckIcon class="h-4 w-4 text-chart-3" />
                                                256-bit encrypted
                                        </span>
                                        <NuxtLink
                                                to="/cart"
                                                class="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                                        >
                                                <ArrowLeftIcon class="h-4 w-4" />
                                                <span class="hidden xs:inline">Back to cart</span>
                                                <span class="xs:hidden">Cart</span>
                                        </NuxtLink>
                                </div>
                        </div>

                        <nav aria-label="Checkout progress" class="pb-3">
                                <ol class="flex items-center gap-1.5 sm:gap-2">
                                        <li
                                                v-for="(step, index) in steps"
                                                :key="step.id"
                                                class="flex min-w-0 flex-1 items-center gap-1.5 sm:gap-2"
                                        >
                                                <button
                                                        type="button"
                                                        :disabled="index > activeIndex"
                                                        :aria-current="index === activeIndex ? 'step' : undefined"
                                                        :class="
                                                                cn(
                                                                        'flex min-w-0 items-center gap-2 rounded-full px-2 py-1 text-xs font-semibold transition-colors sm:px-3',
                                                                        index === activeIndex && 'bg-primary/10 text-primary',
                                                                        index < activeIndex && 'text-primary hover:bg-primary/5',
                                                                        index > activeIndex && 'cursor-default text-muted-foreground',
                                                                )
                                                        "
                                                        @click="goTo(step.id, index)"
                                                >
                                                        <span
                                                                :class="
                                                                        cn(
                                                                                'grid size-5 shrink-0 place-content-center rounded-full border text-[11px]',
                                                                                index === activeIndex && 'border-primary bg-primary text-primary-foreground',
                                                                                index < activeIndex && 'border-primary/30 bg-primary/15 text-primary',
                                                                                index > activeIndex && 'border-border bg-muted text-muted-foreground',
                                                                        )
                                                                "
                                                        >
                                                                {{ index + 1 }}
                                                        </span>
                                                        <span class="truncate">{{ step.label }}</span>
                                                </button>
                                                <span
                                                        v-if="index < steps.length - 1"
                                                        aria-hidden="true"
                                                        :class="cn('h-px flex-1 rounded-full', index < activeIndex ? 'bg-primary/40' : 'bg-border')"
                                                />
                                        </li>
                                </ol>
                        </nav>
                </div>
        </header>
</template>
