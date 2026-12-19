<script setup lang="ts">
import { StoreIcon, TruckIcon, ZapIcon } from "lucide-vue-next";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { formatEtaRange, money } from "~/lib/checkout";
import type { DeliveryOption } from "~/stores/checkout";

const checkout = useCheckoutStore();

const icons = {
        standard: TruckIcon,
        express: ZapIcon,
        pickup: StoreIcon,
};

function etaDate(option: DeliveryOption) {
        const [from, to] = option.etaDays;
        return from === to ? formatEtaRange(from, to).split(" – ")[0] : formatEtaRange(from, to);
}
</script>

<template>
        <section aria-labelledby="delivery-method-heading" class="rounded-2xl border border-border bg-card p-4 sm:p-6">
                <div class="flex flex-wrap items-start justify-between gap-3">
                        <div>
                                <h2 id="delivery-method-heading" class="flex items-center gap-2 font-heading text-lg font-bold">
                                        <span class="grid size-6 place-content-center rounded-full bg-primary/10 text-xs font-bold text-primary">2</span>
                                        Delivery method
                                </h2>
                                <p class="mt-1 text-sm text-muted-foreground">Choose how fast you want your order.</p>
                        </div>
                        <Badge variant="outline" class="rounded-full px-3 py-1 text-[11px]">Prices update live</Badge>
                </div>

                <div v-auto-animate class="mt-4 grid gap-3 sm:grid-cols-3">
                        <button
                                v-for="option in checkout.deliveryOptions"
                                :key="option.id"
                                type="button"
                                role="radio"
                                :aria-checked="checkout.draft.deliveryMethod === option.id"
                                :class="
                                        cn(
                                                'flex flex-col rounded-xl border p-4 text-start transition-colors',
                                                checkout.draft.deliveryMethod === option.id
                                                        ? 'border-primary bg-primary/10 ring-1 ring-primary'
                                                        : 'border-border bg-background hover:border-primary/40',
                                        )
                                "
                                @click="checkout.setDeliveryMethod(option.id)"
                        >
                                <span class="flex items-center gap-2">
                                        <component :is="icons[option.id]" class="h-4 w-4 text-primary" />
                                        <span class="text-sm font-semibold">{{ option.label }}</span>
                                        <span
                                                :class="
                                                        cn(
                                                                'ml-auto grid size-4 shrink-0 place-content-center rounded-full border',
                                                                checkout.draft.deliveryMethod === option.id
                                                                        ? 'border-primary bg-primary text-primary-foreground'
                                                                        : 'border-border',
                                                        )
                                                "
                                        >
                                                <span
                                                        v-if="checkout.draft.deliveryMethod === option.id"
                                                        class="size-1.5 rounded-full bg-primary-foreground"
                                                />
                                        </span>
                                </span>
                                <span class="mt-1 text-xs text-muted-foreground">{{ option.description }}</span>
                                <span class="mt-3 text-sm font-medium">{{ option.etaLabel }}</span>
                                <ClientOnly>
                                        <span class="text-[11px] text-muted-foreground">Arrives {{ etaDate(option) }}</span>
                                        <template #fallback>
                                                <span class="text-[11px] text-muted-foreground">Delivery date shown at review</span>
                                        </template>
                                </ClientOnly>
                                <span class="mt-2 font-heading text-sm font-bold">
                                        <template v-if="checkout.shippingFor(option.id) === 0">Free</template>
                                        <template v-else>{{ money(checkout.shippingFor(option.id)) }}</template>
                                </span>
                        </button>
                </div>

                <div class="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
                        <span>Orders placed before 6 PM ship the same day.</span>
                        <span v-if="checkout.draft.deliveryMethod === 'pickup'" class="font-medium text-warning">
                                Bring a photo ID to collect your order.
                        </span>
                        <span v-else-if="checkout.shippingFor('standard') === 0" class="font-medium text-chart-3">
                                Free standard shipping is active.
                        </span>
                </div>
        </section>
</template>
