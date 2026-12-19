<script setup lang="ts">
import {
        CreditCardIcon,
        MapPinIcon,
        MessageSquareTextIcon,
        PencilIcon,
        ReceiptTextIcon,
        ShieldCheckIcon,
        TruckIcon,
} from "lucide-vue-next";
import { money } from "~/lib/checkout";
import type { CheckoutStep } from "~/stores/checkout";

defineProps<{ paymentSummary: string }>();

const emit = defineEmits<{ edit: [CheckoutStep] }>();

const checkout = useCheckoutStore();
</script>

<template>
        <section aria-labelledby="review-order-heading" class="rounded-2xl border border-border bg-card p-4 sm:p-6">
                <div class="flex flex-wrap items-start justify-between gap-3">
                        <div>
                                <h2 id="review-order-heading" class="flex items-center gap-2 font-heading text-lg font-bold">
                                        <span class="grid size-6 place-content-center rounded-full bg-primary/10 text-xs font-bold text-primary">4</span>
                                        Review your order
                                </h2>
                                <p class="mt-1 text-sm text-muted-foreground">One last look before we charge your payment method.</p>
                        </div>
                        <span class="inline-flex items-center gap-1.5 rounded-full bg-chart-3/15 px-3 py-1 text-xs font-semibold text-chart-3">
                                <ShieldCheckIcon class="h-3.5 w-3.5" /> Ready to place
                        </span>
                </div>

                <div class="mt-4 grid gap-3 sm:grid-cols-2">
                        <div class="rounded-xl border border-border bg-background p-4">
                                <div class="flex items-center justify-between gap-2">
                                        <p class="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
                                                <MapPinIcon class="h-3.5 w-3.5 text-primary" /> Ship to
                                        </p>
                                        <button type="button" class="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline" @click="emit('edit', 'shipping')">
                                                <PencilIcon class="h-3 w-3" /> Edit
                                        </button>
                                </div>
                                <p class="mt-2 text-sm font-semibold">{{ checkout.selectedAddress.name }}</p>
                                <p class="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                                        {{ checkout.selectedAddress.line1 }}<template v-if="checkout.selectedAddress.line2">, {{ checkout.selectedAddress.line2 }}</template><br >
                                        {{ checkout.selectedAddress.city }}, {{ checkout.selectedAddress.governorate }}<br >
                                        {{ checkout.selectedAddress.country }} · {{ checkout.selectedAddress.phone }}
                                </p>
                        </div>

                        <div class="rounded-xl border border-border bg-background p-4">
                                <div class="flex items-center justify-between gap-2">
                                        <p class="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
                                                <TruckIcon class="h-3.5 w-3.5 text-primary" /> Delivery
                                        </p>
                                        <button type="button" class="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline" @click="emit('edit', 'shipping')">
                                                <PencilIcon class="h-3 w-3" /> Edit
                                        </button>
                                </div>
                                <p class="mt-2 text-sm font-semibold">{{ checkout.selectedDelivery.label }}</p>
                                <p class="mt-0.5 text-xs text-muted-foreground">{{ checkout.deliveryEtaLabel }}</p>
                                <p class="mt-0.5 text-xs font-medium">
                                        <template v-if="checkout.shipping === 0">Free</template>
                                        <template v-else>{{ money(checkout.shipping) }}</template>
                                </p>
                        </div>

                        <div class="rounded-xl border border-border bg-background p-4">
                                <div class="flex items-center justify-between gap-2">
                                        <p class="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
                                                <CreditCardIcon class="h-3.5 w-3.5 text-primary" /> Paying with
                                        </p>
                                        <button type="button" class="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline" @click="emit('edit', 'payment')">
                                                <PencilIcon class="h-3 w-3" /> Edit
                                        </button>
                                </div>
                                <p class="mt-2 text-sm font-semibold">{{ checkout.paymentLabel }}</p>
                                <p class="mt-0.5 text-xs text-muted-foreground">{{ paymentSummary }}</p>
                                <p v-if="checkout.draft.promoCode" class="mt-1 inline-flex items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 text-[11px] font-medium text-primary">
                                        {{ checkout.draft.promoCode }} · −{{ money(checkout.discount) }}
                                </p>
                        </div>

                        <div class="rounded-xl border border-border bg-background p-4">
                                <div class="flex items-center justify-between gap-2">
                                        <p class="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
                                                <ReceiptTextIcon class="h-3.5 w-3.5 text-primary" /> Billing address
                                        </p>
                                        <button type="button" class="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline" @click="emit('edit', 'payment')">
                                                <PencilIcon class="h-3 w-3" /> Edit
                                        </button>
                                </div>
                                <template v-if="checkout.draft.billingSameAsShipping">
                                        <p class="mt-2 text-sm font-semibold">Same as shipping address</p>
                                        <p class="mt-0.5 text-xs text-muted-foreground">{{ checkout.selectedAddress.city }}, {{ checkout.selectedAddress.country }}</p>
                                </template>
                                <template v-else>
                                        <p class="mt-2 text-sm font-semibold">{{ checkout.draft.billing.name }}</p>
                                        <p class="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                                                {{ checkout.draft.billing.line1 }}<template v-if="checkout.draft.billing.line2">, {{ checkout.draft.billing.line2 }}</template><br >
                                                {{ checkout.draft.billing.city }}, {{ checkout.draft.billing.governorate }}<br >
                                                {{ checkout.draft.billing.country }}<template v-if="checkout.draft.billing.postalCode"> · {{ checkout.draft.billing.postalCode }}</template>
                                        </p>
                                </template>
                        </div>
                </div>

                <p v-if="checkout.draft.deliveryInstructions" class="mt-3 flex items-start gap-2 rounded-xl bg-secondary/60 px-4 py-3 text-xs text-muted-foreground">
                        <MessageSquareTextIcon class="mt-0.5 h-3.5 w-3.5 shrink-0" />
                        “{{ checkout.draft.deliveryInstructions }}”
                </p>

                <p class="mt-4 text-[11px] text-muted-foreground">
                        By placing your order you agree to our
                        <NuxtLink to="/terms" class="underline hover:text-foreground">Terms of Sale</NuxtLink>
                        and
                        <NuxtLink to="/privacy" class="underline hover:text-foreground">Privacy Policy</NuxtLink>.
                </p>
        </section>
</template>
