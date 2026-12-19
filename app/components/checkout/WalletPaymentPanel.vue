<script setup lang="ts">
import { AlertCircleIcon, CoinsIcon, WalletIcon } from "lucide-vue-next";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { money, roundMoney } from "~/lib/checkout";
import { WALLET_BALANCE, COD_FEE } from "~/stores/checkout";

defineProps<{ error?: string }>();

const checkout = useCheckoutStore();

const amountDisplay = computed({
        get: () => (checkout.draft.walletAmount > 0 ? String(checkout.draft.walletAmount) : ""),
        set: (value: string) => {
                const parsed = Number.parseFloat(value.replace(/[^\d.]/g, ""));
                checkout.setWalletAmount(Number.isFinite(parsed) ? parsed : 0);
        },
});

const partials = [25, 50];

function applyAmount(value: number) {
        checkout.setWalletAmount(value);
}
</script>

<template>
        <div class="grid gap-3">
                <div class="flex flex-wrap items-center justify-between gap-2">
                        <p class="flex items-center gap-2 text-sm font-semibold">
                                <WalletIcon class="h-4 w-4 text-primary" />
                                MeNow Wallet balance
                        </p>
                        <Badge variant="secondary" class="gap-1 rounded-full bg-primary/10 px-2.5 py-0.5 text-primary">
                                <CoinsIcon class="h-3 w-3" /> {{ money(WALLET_BALANCE) }} available
                        </Badge>
                </div>

                <div class="flex items-center justify-between gap-3 rounded-xl bg-secondary/60 px-4 py-3">
                        <div>
                                <Label for="use-wallet" class="cursor-pointer text-sm font-medium">Use my balance</Label>
                                <p class="text-[11px] text-muted-foreground">Apply part or all of your saved credit.</p>
                        </div>
                        <Switch
                                id="use-wallet"
                                :model-value="checkout.draft.walletApplied"
                                @update:model-value="checkout.setWalletApplied($event)"
                        />
                </div>

                <div v-auto-animate>
                        <div v-if="checkout.draft.walletApplied" class="grid gap-3">
                                <div class="grid gap-1.5">
                                        <Label for="wallet-amount">Amount to apply</Label>
                                        <div class="relative">
                                                <span class="pointer-events-none absolute inset-y-0 left-3 flex items-center text-sm text-muted-foreground">$</span>
                                                <Input
                                                        id="wallet-amount"
                                                        v-model="amountDisplay"
                                                        inputmode="decimal"
                                                        class="h-11 rounded-lg pl-7"
                                                        :aria-invalid="!!error"
                                                />
                                        </div>
                                </div>

                                <div class="flex flex-wrap gap-2">
                                        <Button
                                                v-for="value in partials"
                                                :key="value"
                                                type="button"
                                                variant="outline"
                                                size="sm"
                                                class="h-8 rounded-full text-xs"
                                                @click="applyAmount(value)"
                                        >
                                                {{ money(value) }}
                                        </Button>
                                        <Button type="button" variant="outline" size="sm" class="h-8 rounded-full text-xs" @click="applyAmount(WALLET_BALANCE)">
                                                Use full balance
                                        </Button>
                                </div>

                                <div class="grid gap-1 rounded-xl bg-primary/10 px-4 py-3 text-xs text-primary">
                                        <p>Applying {{ money(checkout.walletCredit) }} from your wallet.</p>
                                        <p v-if="checkout.walletRemaining > 0" class="flex items-center gap-1.5 font-medium text-warning">
                                                <AlertCircleIcon class="h-3.5 w-3.5" />
                                                {{ money(checkout.walletRemaining) }} remains — pay cash on delivery ({{ money(COD_FEE) }} fee).
                                        </p>
                                        <p v-else class="font-medium text-chart-3">Your order is fully covered by wallet credit.</p>
                                </div>
                        </div>

                        <p v-else class="text-[11px] text-muted-foreground">
                                Turn on the switch to apply your saved balance to this order.
                        </p>
                </div>

                <div v-auto-animate>
                        <p v-if="error" class="text-xs text-destructive">{{ error }}</p>
                        <p v-else class="text-[11px] text-muted-foreground">
                                Remaining after wallet: <span class="font-medium text-foreground">{{ money(roundMoney(checkout.walletRemaining)) }}</span>
                        </p>
                </div>
        </div>
</template>
