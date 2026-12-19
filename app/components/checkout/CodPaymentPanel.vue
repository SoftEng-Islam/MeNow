<script setup lang="ts">
import { BanknoteIcon, PhoneIcon, TruckIcon } from "lucide-vue-next";
import { Badge } from "@/components/ui/badge";
import { money } from "~/lib/checkout";
import { COD_FEE } from "~/stores/checkout";

defineProps<{ error?: string }>();

const checkout = useCheckoutStore();
</script>

<template>
        <div class="grid gap-3">
                <div class="flex flex-wrap items-center justify-between gap-2">
                        <p class="flex items-center gap-2 text-sm font-semibold">
                                <BanknoteIcon class="h-4 w-4 text-primary" />
                                Pay the courier in cash
                        </p>
                        <Badge variant="secondary" class="gap-1 rounded-full bg-warning/10 px-2.5 py-0.5 text-warning">
                                {{ money(COD_FEE) }} COD fee
                        </Badge>
                </div>

                <p class="rounded-xl bg-warning/10 px-4 py-3 text-xs leading-relaxed text-warning">
                        Our team will call to confirm your order before dispatch. Keep exact change ready — a valid photo ID may be
                        requested for orders over $300.
                </p>

                <div class="grid gap-2 text-xs text-muted-foreground sm:grid-cols-3">
                        <span class="flex items-center gap-1.5"><PhoneIcon class="h-3.5 w-3.5 text-primary" /> Phone confirmation call</span>
                        <span class="flex items-center gap-1.5"><TruckIcon class="h-3.5 w-3.5 text-primary" /> Pay at your door</span>
                        <span class="flex items-center gap-1.5"><BanknoteIcon class="h-3.5 w-3.5 text-primary" /> Cash only</span>
                </div>

                <div v-auto-animate>
                        <p v-if="error" class="text-xs text-destructive">{{ error }}</p>
                        <p v-else class="text-[11px] text-muted-foreground">
                                We’ll use the mobile number from your shipping address:
                                <span class="font-medium text-foreground">{{ checkout.selectedAddress.phone || "not added yet" }}</span>
                        </p>
                </div>
        </div>
</template>
