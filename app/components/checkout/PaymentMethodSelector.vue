<script setup lang="ts">
import {
        BanknoteIcon,
        CalendarClockIcon,
        CreditCardIcon,
        LockIcon,
        ShieldCheckIcon,
        WalletIcon,
} from "lucide-vue-next";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { cardNetworkLabel, detectCardNetwork, money, phoneValid } from "~/lib/checkout";
import { COD_FEE, WALLET_BALANCE, type PaymentMethodId } from "~/stores/checkout";

const checkout = useCheckoutStore();
const emit = defineEmits<{ "update:valid": [boolean] }>();

const cardForm = ref<{ validate: () => boolean; getSummary: () => string } | null>(null);

function setCardForm(el: unknown) {
        if (el) cardForm.value = el as { validate: () => boolean; getSummary: () => string };
}
const cardValid = ref(false);
const codError = ref("");
const installmentsError = ref("");
const walletError = ref("");

const cardFormData = reactive({ number: "", expiry: "", cvv: "", name: "" });

const icons = {
        card: CreditCardIcon,
        cod: BanknoteIcon,
        installments: CalendarClockIcon,
        wallet: WalletIcon,
};

const phoneOk = computed(() => phoneValid(checkout.selectedAddress.phone));

const cardSummary = computed(() => {
        const digits = cardFormData.number.replace(/\D/g, "");
        if (digits.length < 4) return "Card";
        return `${cardNetworkLabel[detectCardNetwork(digits)]} •••• ${digits.slice(-4)}`;
});

const valid = computed(() => {
        switch (checkout.draft.paymentMethod) {
                case "card":
                        return cardValid.value;
                case "cod":
                case "installments":
                        return phoneOk.value;
                case "wallet":
                        return (
                                checkout.draft.walletApplied
                                && checkout.draft.walletAmount > 0
                                && (checkout.walletRemaining === 0 || phoneOk.value)
                        );
                default:
                        return false;
        }
});

watch(valid, value => emit("update:valid", value), { immediate: true });

function select(id: PaymentMethodId) {
        checkout.setPaymentMethod(id);
        if (id === "wallet" && !checkout.draft.walletApplied) checkout.setWalletApplied(true);
        codError.value = "";
        installmentsError.value = "";
        walletError.value = "";
}

function validate() {
        codError.value = "";
        installmentsError.value = "";
        walletError.value = "";

        if (checkout.draft.paymentMethod === "card") {
                return cardForm.value?.validate() ?? false;
        }

        if (!phoneOk.value) {
                const message = "Add a valid mobile number in the shipping step so the courier can reach you.";
                if (checkout.draft.paymentMethod === "cod") codError.value = message;
                if (checkout.draft.paymentMethod === "installments") installmentsError.value = message;
                if (checkout.draft.paymentMethod === "wallet") walletError.value = message;
                return false;
        }

        if (checkout.draft.paymentMethod === "wallet") {
                if (!checkout.draft.walletApplied || checkout.draft.walletAmount <= 0) {
                        walletError.value = "Choose how much wallet balance to apply.";
                        return false;
                }
        }

        return true;
}

function getSummary() {
        switch (checkout.draft.paymentMethod) {
                case "card":
                        return cardSummary.value;
                case "cod":
                        return `${money(COD_FEE)} COD fee`;
                case "installments":
                        return `${checkout.draft.installmentMonths} × ${money(checkout.installmentMonthly)}/mo`;
                case "wallet":
                        return checkout.walletRemaining > 0
                                ? `${money(checkout.walletCredit)} wallet + ${money(checkout.walletRemaining)} on delivery`
                                : `${money(checkout.walletCredit)} wallet credit`;
                default:
                        return "";
        }
}

defineExpose({ validate, getSummary });
</script>

<template>
        <section aria-labelledby="payment-method-heading" class="rounded-2xl border border-border bg-card p-4 sm:p-6">
                <div class="flex flex-wrap items-start justify-between gap-3">
                        <div>
                                <h2 id="payment-method-heading" class="flex items-center gap-2 font-heading text-lg font-bold">
                                        <span class="grid size-6 place-content-center rounded-full bg-primary/10 text-xs font-bold text-primary">3</span>
                                        Payment method
                                </h2>
                                <p class="mt-1 text-sm text-muted-foreground">All transactions are encrypted and secure.</p>
                        </div>
                        <Badge variant="secondary" class="gap-1.5 rounded-full px-3 py-1">
                                <LockIcon class="h-3.5 w-3.5" /> PCI-DSS compliant
                        </Badge>
                </div>

                <div v-auto-animate class="mt-4 grid gap-3">
                        <div
                                v-for="option in checkout.paymentOptions"
                                :key="option.id"
                                :class="
                                        cn(
                                                'overflow-hidden rounded-xl border transition-colors',
                                                checkout.draft.paymentMethod === option.id
                                                        ? 'border-primary bg-primary/5 ring-1 ring-primary'
                                                        : 'border-border bg-background',
                                        )
                                "
                        >
                                <button
                                        type="button"
                                        role="radio"
                                        :aria-checked="checkout.draft.paymentMethod === option.id"
                                        class="flex w-full items-start gap-3 p-4 text-start"
                                        @click="select(option.id)"
                                >
                                        <span
                                                :class="
                                                        cn(
                                                                'grid size-9 shrink-0 place-content-center rounded-full',
                                                                checkout.draft.paymentMethod === option.id
                                                                        ? 'bg-primary/15 text-primary'
                                                                        : 'bg-secondary text-muted-foreground',
                                                        )
                                                "
                                        >
                                                <component :is="icons[option.id]" class="h-4 w-4" />
                                        </span>
                                        <span class="min-w-0 flex-1">
                                                <span class="flex flex-wrap items-center gap-2">
                                                        <span class="text-sm font-semibold">{{ option.label }}</span>
                                                        <Badge
                                                                v-if="option.id === 'cod'"
                                                                variant="secondary"
                                                                class="rounded-full bg-warning/10 px-2 py-0 text-[10px] text-warning"
                                                        >
                                                                {{ money(COD_FEE) }} fee
                                                        </Badge>
                                                        <Badge
                                                                v-else-if="option.id === 'installments'"
                                                                variant="secondary"
                                                                class="rounded-full bg-chart-3/15 px-2 py-0 text-[10px] text-chart-3"
                                                        >
                                                                0% APR
                                                        </Badge>
                                                        <Badge
                                                                v-else-if="option.id === 'wallet'"
                                                                variant="secondary"
                                                                class="rounded-full bg-primary/10 px-2 py-0 text-[10px] text-primary"
                                                        >
                                                                {{ money(WALLET_BALANCE) }}
                                                        </Badge>
                                                        <span v-else class="text-[11px] text-muted-foreground">Visa · MC · Amex</span>
                                                </span>
                                                <span class="mt-0.5 block text-xs text-muted-foreground">{{ option.description }}</span>
                                        </span>
                                        <span
                                                :class="
                                                        cn(
                                                                'mt-1 grid size-4 shrink-0 place-content-center rounded-full border',
                                                                checkout.draft.paymentMethod === option.id
                                                                        ? 'border-primary bg-primary text-primary-foreground'
                                                                        : 'border-border',
                                                        )
                                                "
                                        >
                                                <span
                                                        v-if="checkout.draft.paymentMethod === option.id"
                                                        class="size-1.5 rounded-full bg-primary-foreground"
                                                />
                                        </span>
                                </button>

                                <div v-auto-animate class="px-4 pb-4">
                                        <div
                                                v-if="checkout.draft.paymentMethod === option.id"
                                                class="rounded-xl border border-border bg-card p-4"
                                        >
                                                <CardPaymentForm
                                                        v-if="option.id === 'card'"
                                                        :ref="setCardForm"
                                                        :form="cardFormData"
                                                        @update:valid="cardValid = $event"
                                                />
                                                <CodPaymentPanel v-else-if="option.id === 'cod'" :error="codError" />
                                                <InstallmentsPaymentPanel v-else-if="option.id === 'installments'" :error="installmentsError" />
                                                <WalletPaymentPanel v-else-if="option.id === 'wallet'" :error="walletError" />
                                        </div>
                                </div>
                        </div>
                </div>

                <p class="mt-4 flex items-center justify-center gap-1.5 text-center text-[11px] text-muted-foreground">
                        <ShieldCheckIcon class="h-3.5 w-3.5 text-chart-3" />
                        Your payment details are protected with 256-bit TLS encryption.
                </p>
        </section>
</template>
