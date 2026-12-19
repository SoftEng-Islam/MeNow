<script setup lang="ts">
import {
        ArrowRightIcon,
        BanknoteIcon,
        CalendarClockIcon,
        CheckCircle2Icon,
        CheckIcon,
        CopyIcon,
        CreditCardIcon,
        HomeIcon,
        MapPinIcon,
        PackageIcon,
        WalletIcon,
} from "lucide-vue-next";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { money } from "~/lib/checkout";
import { tintBgClasses, tintTextClasses } from "~/lib/shoes";
import type { Component } from "vue";
import type { PaymentMethodId } from "~/stores/checkout";

const checkout = useCheckoutStore();
const auth = useAuthStore();
const { copy, copied } = useClipboard();

const order = computed(() => checkout.lastOrder);

const paymentIcons: Record<PaymentMethodId, Component> = {
        card: CreditCardIcon,
        cod: BanknoteIcon,
        installments: CalendarClockIcon,
        wallet: WalletIcon,
};

function copyOrderNumber() {
        if (!order.value) return;
        copy(order.value.id);
}
</script>

<template>
        <div v-if="order" class="mx-auto max-w-2xl">
                <div class="rounded-3xl border border-border bg-card p-6 text-center shadow-sm sm:p-10">
                        <div class="mx-auto grid size-16 place-content-center rounded-full bg-chart-3/15">
                                <CheckCircle2Icon class="h-9 w-9 text-chart-3" />
                        </div>
                        <h1 class="mt-4 font-heading text-2xl font-bold sm:text-3xl">Order confirmed</h1>
                        <p class="mt-2 text-sm text-muted-foreground">
                                Thanks{{ auth.isLoggedIn ? `, ${auth.displayName}` : "" }} — your kicks are on the way.
                                A confirmation email{{ auth.user?.email ? ` to ${auth.user.email}` : "" }} is on its way.
                        </p>

                        <div class="mx-auto mt-5 flex w-fit items-center gap-2 rounded-full border border-border bg-background px-4 py-2">
                                <span class="text-sm font-semibold tracking-wide">{{ order.id }}</span>
                                <Button
                                        variant="ghost"
                                        size="icon"
                                        class="h-7 w-7 rounded-full"
                                        :aria-label="copied ? 'Order number copied' : 'Copy order number'"
                                        @click="copyOrderNumber"
                                >
                                        <CheckIcon v-if="copied" class="h-4 w-4 text-chart-3" />
                                        <CopyIcon v-else class="h-4 w-4" />
                                </Button>
                        </div>
                        <p v-if="copied" class="mt-1 text-[11px] text-chart-3">Order number copied</p>

                        <div class="mt-6 grid gap-3 text-start sm:grid-cols-2">
                                <div class="rounded-2xl bg-primary/10 p-4">
                                        <p class="flex items-center gap-1.5 text-xs font-semibold text-primary">
                                                <PackageIcon class="h-3.5 w-3.5" /> Estimated delivery
                                        </p>
                                        <p class="mt-1 text-sm font-semibold">{{ order.deliveryEta }}</p>
                                        <p class="text-xs text-muted-foreground">{{ order.deliveryLabel }}</p>
                                </div>
                                <div class="rounded-2xl bg-secondary/60 p-4">
                                        <p class="flex items-center gap-1.5 text-xs font-semibold">
                                                <component :is="paymentIcons[order.paymentMethod]" class="h-3.5 w-3.5 text-primary" />
                                                Paid with
                                        </p>
                                        <p class="mt-1 text-sm font-semibold">{{ order.paymentLabel }}</p>
                                        <p class="text-xs text-muted-foreground">{{ money(order.total) }} total</p>
                                </div>
                        </div>
                </div>

                <div class="mt-4 rounded-3xl border border-border bg-card p-5 sm:p-6">
                        <div class="flex items-center justify-between gap-2">
                                <h2 class="font-heading text-base font-bold">What you ordered</h2>
                                <Badge variant="secondary" class="rounded-full">{{ order.items.length }} {{ order.items.length === 1 ? "item" : "items" }}</Badge>
                        </div>

                        <ul v-auto-animate class="mt-4 space-y-3">
                                <li v-for="(item, index) in order.items" :key="index" class="flex items-center gap-3">
                                        <span
                                                class="flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-xl"
                                                :class="tintBgClasses[item.tint]"
                                        >
                                                <HomeShoeVisual
                                                        :image="item.image"
                                                        :class="['h-9 w-9', tintTextClasses[item.tint]]"
                                                />
                                        </span>
                                        <div class="min-w-0 flex-1">
                                                <p class="truncate text-sm font-medium">{{ item.name }}</p>
                                                <p class="text-xs text-muted-foreground">
                                                        <template v-if="item.size > 0">EU {{ item.size }}</template>
                                                        <template v-else>One size</template>
                                                        <template v-if="item.colorway"> · {{ item.colorway }}</template>
                                                        · Qty {{ item.qty }}
                                                </p>
                                        </div>
                                        <p class="shrink-0 text-sm font-semibold">{{ money(item.price * item.qty) }}</p>
                                </li>
                        </ul>

                        <Separator class="my-4" />

                        <div v-if="order.address" class="flex items-start gap-2 text-xs text-muted-foreground">
                                <MapPinIcon class="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                                <p>
                                        <span class="font-medium text-foreground">{{ order.address.name }}</span><br >
                                        {{ order.address.line1 }}<template v-if="order.address.line2">, {{ order.address.line2 }}</template><br >
                                        {{ order.address.city }}, {{ order.address.governorate }} · {{ order.address.country }}<br >
                                        {{ order.address.phone }}
                                </p>
                        </div>
                </div>

                <div class="mt-6 flex flex-col gap-2 sm:flex-row">
                        <Button class="h-11 flex-1 rounded-full" as-child>
                                <NuxtLink to="/orders">
                                        <PackageIcon class="mr-2 h-4 w-4" /> View my orders
                                        <ArrowRightIcon class="ml-2 h-4 w-4" />
                                </NuxtLink>
                        </Button>
                        <Button variant="outline" class="h-11 flex-1 rounded-full" as-child>
                                <NuxtLink to="/">
                                        <HomeIcon class="mr-2 h-4 w-4" /> Continue shopping
                                </NuxtLink>
                        </Button>
                </div>
                <p class="mt-3 text-center text-[11px] text-muted-foreground">
                        Need to change something?
                        <NuxtLink to="/orders?tab=returns" class="text-primary hover:underline">Start a return or exchange</NuxtLink>
                        · <NuxtLink to="/profile" class="hover:underline">Manage profile</NuxtLink>
                </p>
        </div>
</template>
