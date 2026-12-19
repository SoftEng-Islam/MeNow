<script setup lang="ts">
import {
        ChevronRightIcon,
        Loader2Icon,
        LockIcon,
        RotateCcwIcon,
        ShieldCheckIcon,
        TagIcon,
        TruckIcon,
} from "lucide-vue-next";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { money } from "~/lib/checkout";
import { tintBgClasses, tintTextClasses } from "~/lib/shoes";
import { FREE_SHIPPING_THRESHOLD } from "~/stores/checkout";

const props = withDefaults(
        defineProps<{
                ctaLabel?: string;
                ctaLoading?: boolean;
                ctaDisabled?: boolean;
                compact?: boolean;
        }>(),
        { ctaLabel: "Pay now", ctaLoading: false, ctaDisabled: false, compact: false },
);

const emit = defineEmits<{ cta: [] }>();

const cart = useCartStore();
const checkout = useCheckoutStore();

const toFreeShipping = computed(() =>
        Math.max(0, FREE_SHIPPING_THRESHOLD - (checkout.subtotal - checkout.discount)),
);

const showFreeShippingHint = computed(
        () => checkout.draft.deliveryMethod === "standard" && checkout.shipping > 0 && toFreeShipping.value > 0,
);
</script>

<template>
        <aside
                :class="
                        cn(
                                'rounded-2xl border border-border bg-card shadow-sm',
                                props.compact ? 'p-4' : 'p-5 sm:p-6',
                        )
                "
                aria-label="Order summary"
        >
                <div class="flex items-center justify-between gap-2">
                        <h2 class="font-heading text-lg font-bold">Order summary</h2>
                        <span class="text-xs text-muted-foreground">{{ checkout.itemCount }} {{ checkout.itemCount === 1 ? "item" : "items" }}</span>
                </div>

                <!-- items -->
                <ul v-auto-animate :class="['mt-4 space-y-3', props.compact ? 'max-h-64' : 'max-h-72', 'overflow-y-auto pr-1']">
                        <li v-for="item in cart.detailed" :key="`${item.productId}-${item.size}-${item.colorway ?? ''}`" class="flex items-center gap-3">
                                <NuxtLink
                                        :to="`/e-commerce/${item.productId}`"
                                        class="flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-xl"
                                        :class="tintBgClasses[item.product.tint]"
                                >
                                        <HomeShoeVisual
                                                :tint="item.product.tint"
                                                :image="item.product.image"
                                                :class="['h-9 w-9', tintTextClasses[item.product.tint]]"
                                        />
                                </NuxtLink>
                                <div class="min-w-0 flex-1">
                                        <p class="truncate text-sm font-medium">{{ item.product.name }}</p>
                                        <p class="text-xs text-muted-foreground">
                                                <template v-if="item.kind === 'shoe'">
                                                        EU {{ item.size }}<template v-if="item.colorway"> · {{ item.colorway }}</template>
                                                </template>
                                                <template v-else>One size</template>
                                                · Qty {{ item.qty }}
                                        </p>
                                </div>
                                <p class="shrink-0 text-sm font-semibold">{{ money(item.product.price * item.qty) }}</p>
                        </li>
                </ul>

                <!-- free shipping nudge -->
                <div v-if="showFreeShippingHint" class="mt-4 rounded-xl bg-secondary/60 px-3 py-2">
                        <p class="flex items-center gap-1.5 text-[11px] text-muted-foreground">
                                <TruckIcon class="h-3.5 w-3.5" />
                                Add {{ money(toFreeShipping) }} more for free standard shipping
                        </p>
                        <div class="mt-1.5 h-1.5 overflow-hidden rounded-full bg-muted">
                                <div
                                        class="h-full rounded-full bg-primary transition-all duration-500"
                                        :style="{ width: `${Math.min(100, ((checkout.subtotal - checkout.discount) / FREE_SHIPPING_THRESHOLD) * 100)}%` }"
                                />
                        </div>
                </div>

                <Separator class="my-4" />

                <dl class="space-y-2.5 text-sm">
                        <div class="flex justify-between gap-3">
                                <dt class="text-muted-foreground">Subtotal</dt>
                                <dd class="font-medium">{{ money(checkout.subtotal) }}</dd>
                        </div>
                        <div class="flex justify-between gap-3">
                                <dt class="text-muted-foreground">Shipping · {{ checkout.selectedDelivery.label }}</dt>
                                <dd class="font-medium">
                                        <template v-if="checkout.shipping === 0">
                                                <span class="text-chart-3">Free</span>
                                        </template>
                                        <template v-else>{{ money(checkout.shipping) }}</template>
                                </dd>
                        </div>
                        <div v-if="checkout.codFee > 0" class="flex justify-between gap-3">
                                <dt class="text-muted-foreground">Cash on delivery fee</dt>
                                <dd class="font-medium text-warning">{{ money(checkout.codFee) }}</dd>
                        </div>
                        <div v-if="checkout.discount > 0" class="flex justify-between gap-3 text-chart-3">
                                <dt class="flex items-center gap-1">
                                        <TagIcon class="h-3.5 w-3.5" />
                                        Promo {{ checkout.appliedPromo?.code }}
                                </dt>
                                <dd class="font-medium">−{{ money(checkout.discount) }}</dd>
                        </div>
                        <div v-if="checkout.walletCredit > 0" class="flex justify-between gap-3">
                                <dt class="text-muted-foreground">Wallet credit</dt>
                                <dd class="font-medium">−{{ money(checkout.walletCredit) }}</dd>
                        </div>
                        <div class="flex justify-between gap-3">
                                <dt class="text-muted-foreground">Estimated tax (8%)</dt>
                                <dd class="font-medium">{{ money(checkout.tax) }}</dd>
                        </div>
                </dl>

                <Separator class="my-4" />

                <div class="flex items-baseline justify-between gap-3">
                        <span class="font-heading text-base font-bold">Total</span>
                        <span class="font-heading text-2xl font-bold">{{ money(checkout.total) }}</span>
                </div>
                <p class="mt-1 text-end text-[11px] text-muted-foreground">USD · duties &amp; taxes included</p>

                <Button
                        class="mt-4 h-12 w-full rounded-full text-base font-semibold"
                        :disabled="props.ctaDisabled || props.ctaLoading"
                        @click="emit('cta')"
                >
                        <Loader2Icon v-if="props.ctaLoading" class="mr-2 h-4 w-4 animate-spin" />
                        <LockIcon v-else class="mr-2 h-4 w-4" />
                        {{ props.ctaLoading ? "Processing…" : props.ctaLabel }}
                </Button>

                <p class="mt-2 text-center text-[11px] text-muted-foreground">
                        Paying with <span class="font-medium text-foreground">{{ checkout.paymentLabel }}</span>
                </p>

                <!-- trust signals -->
                <div class="mt-4 space-y-2 border-t border-border pt-4">
                        <p class="flex items-center gap-2 text-[11px] text-muted-foreground">
                                <LockIcon class="h-3.5 w-3.5 shrink-0 text-chart-3" />
                                Encrypted checkout · we never share your card details
                        </p>
                        <NuxtLink
                                to="/orders?tab=returns"
                                class="flex items-center gap-2 text-[11px] text-muted-foreground transition-colors hover:text-foreground"
                        >
                                <RotateCcwIcon class="h-3.5 w-3.5 shrink-0 text-chart-3" />
                                Free size exchange within 30 days
                                <ChevronRightIcon class="ml-auto h-3.5 w-3.5" />
                        </NuxtLink>
                        <NuxtLink
                                to="/orders?tab=returns"
                                class="flex items-center gap-2 text-[11px] text-muted-foreground transition-colors hover:text-foreground"
                        >
                                <ShieldCheckIcon class="h-3.5 w-3.5 shrink-0 text-chart-3" />
                                Easy returns &amp; buyer protection
                                <ChevronRightIcon class="ml-auto h-3.5 w-3.5" />
                        </NuxtLink>
                </div>

                <p class="mt-3 text-center text-[10px] text-muted-foreground">
                        By placing your order you agree to our
                        <NuxtLink to="/terms" class="underline hover:text-foreground">Terms</NuxtLink>
                        and
                        <NuxtLink to="/privacy" class="underline hover:text-foreground">Privacy Policy</NuxtLink>.
                </p>
        </aside>
</template>
