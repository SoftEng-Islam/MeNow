<script setup lang="ts">
import { money } from "~/lib/checkout";
import type { CheckoutStep } from "~/stores/checkout";

definePageMeta({ layout: "checkout" });

useHead({ title: "Secure Checkout — MeNow" });
useSeoMeta({
        description: "Complete your MeNow order with encrypted card payment, cash on delivery, installments, or wallet credit.",
        robots: "noindex, nofollow",
});

const checkout = useCheckoutStore();
const cart = useCartStore();
const route = useRoute();
const toast = useToast();

const shippingRef = ref<{ validate: () => boolean } | null>(null);
const paymentRef = ref<{ validate: () => boolean; getSummary: () => string } | null>(null);
const billingRef = ref<{ validate: () => boolean } | null>(null);

const shippingValid = ref(false);
const paymentValid = ref(false);
const billingValid = ref(false);
const paymentSummary = ref("");

const stepValid = computed(() => {
        switch (checkout.step) {
                case "shipping":
                        return shippingValid.value;
                case "payment":
                        return paymentValid.value && billingValid.value;
                case "review":
                        return shippingValid.value && paymentValid.value && billingValid.value;
                default:
                        return false;
        }
});

const ctaLabel = computed(() => {
        switch (checkout.step) {
                case "shipping":
                        return "Continue to payment";
                case "payment":
                        return "Review order";
                default:
                        return `Pay ${money(checkout.total)}`;
        }
});

const ctaDisabled = computed(() => !stepValid.value || checkout.submitting);

watch(
        () => checkout.step,
        () => {
                if (import.meta.client) window.scrollTo({ top: 0, behavior: "smooth" });
        },
);

onMounted(() => {
        checkout.prefillFromUser();

        // A cart with items means a fresh checkout — drop any previous confirmation.
        if (cart.count > 0 && checkout.lastOrder) checkout.lastOrder = null;

        const promo = typeof route.query.promo === "string" ? route.query.promo : "";
        if (promo && !checkout.appliedPromo) {
                const result = checkout.applyPromo(promo);
                if (!result.ok) {
                        toast.add({ title: "Promo code not applied", description: result.message });
                }
        }
});

async function handleCta() {
        if (checkout.step === "shipping") {
                if (!(shippingRef.value?.validate() ?? false)) {
                        toast.add({
                                title: "Add a delivery address",
                                description: "Choose a saved address or add a new one before continuing.",
                        });
                        return;
                }
                checkout.setStep("payment");
                return;
        }

        if (checkout.step === "payment") {
                const paymentOk = paymentRef.value?.validate() ?? false;
                const billingOk = billingRef.value?.validate() ?? false;
                if (!paymentOk || !billingOk) {
                        toast.add({
                                title: "Check your payment details",
                                description: "Fix the highlighted fields before reviewing your order.",
                        });
                        return;
                }
                paymentSummary.value = paymentRef.value?.getSummary() ?? "";
                checkout.setStep("review");
                return;
        }

        const shippingOk = shippingRef.value?.validate() ?? false;
        const paymentOk = paymentRef.value?.validate() ?? false;
        const billingOk = billingRef.value?.validate() ?? false;
        if (!shippingOk || !paymentOk || !billingOk) {
                checkout.setStep("payment");
                toast.add({
                        title: "Something needs your attention",
                        description: "Review your shipping and payment details before paying.",
                });
                return;
        }

        const order = await checkout.placeOrder(paymentRef.value?.getSummary());
        if (order) {
                toast.add({
                        title: "Order placed",
                        description: `${order.id} is confirmed — ${order.deliveryLabel.toLowerCase()} · ${order.deliveryEta}.`,
                });
        }
}

function editStep(step: CheckoutStep) {
        checkout.setStep(step);
}
</script>

<template>
        <div class="pb-24 lg:pb-0">
                <ClientOnly>
                        <OrderConfirmationState
                                v-if="checkout.showConfirmation"
                                class="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:py-12"
                        />

                        <CheckoutEmptyState
                                v-else-if="cart.count === 0"
                                class="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16"
                        />

                        <div v-else class="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:py-10">
                                <div class="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-8">
                                        <div class="min-w-0 space-y-4">
                                                <div v-show="checkout.step === 'shipping'" class="space-y-4">
                                                        <ShippingAddressSection
                                                                ref="shippingRef"
                                                                @update:valid="shippingValid = $event"
                                                        />
                                                        <DeliveryMethodSection />
                                                </div>

                                                <div v-show="checkout.step === 'payment'" class="space-y-4">
                                                        <PaymentMethodSelector
                                                                ref="paymentRef"
                                                                @update:valid="paymentValid = $event"
                                                        />
                                                        <BillingAddressToggle
                                                                ref="billingRef"
                                                                @update:valid="billingValid = $event"
                                                        />
                                                        <PromoCodeBox />
                                                </div>

                                                <ReviewOrderSection
                                                        v-if="checkout.step === 'review'"
                                                        :payment-summary="paymentSummary"
                                                        @edit="editStep"
                                                />
                                        </div>

                                        <div class="hidden lg:sticky lg:top-24 lg:block lg:self-start">
                                                <OrderSummaryPanel
                                                        :cta-label="ctaLabel"
                                                        :cta-loading="checkout.submitting"
                                                        :cta-disabled="ctaDisabled"
                                                        @cta="handleCta"
                                                />
                                        </div>
                                </div>
                        </div>

                        <template #fallback>
                                <div class="mx-auto max-w-7xl px-4 py-8 sm:px-6">
                                        <div class="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
                                                <div class="space-y-4">
                                                        <div class="h-64 animate-pulse rounded-2xl bg-muted" />
                                                        <div class="h-48 animate-pulse rounded-2xl bg-muted" />
                                                </div>
                                                <div class="hidden h-96 animate-pulse rounded-2xl bg-muted lg:block" />
                                        </div>
                                </div>
                        </template>
                </ClientOnly>

                <ClientOnly>
                        <CheckoutMobileSummary
                                v-if="!checkout.showConfirmation && cart.count > 0"
                                :cta-label="ctaLabel"
                                :cta-loading="checkout.submitting"
                                :cta-disabled="ctaDisabled"
                                @cta="handleCta"
                        />
                </ClientOnly>
        </div>
</template>
