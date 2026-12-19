<script setup lang="ts">
import { CreditCardIcon, LockIcon, ShieldCheckIcon } from "lucide-vue-next";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import {
        cardNetworkLabel,
        detectCardNetwork,
        expiryValid,
        formatCardNumber,
        formatExpiry,
        luhnValid,
} from "~/lib/checkout";

const checkout = useCheckoutStore();
const emit = defineEmits<{ "update:valid": [boolean] }>();

const props = defineProps<{
        form: { number: string; expiry: string; cvv: string; name: string };
}>();

const attempted = ref(false);
type CardField = "number" | "expiry" | "cvv" | "name";
const touched = reactive<Record<CardField, boolean>>({
        number: false,
        expiry: false,
        cvv: false,
        name: false,
});

const card = props.form;

const network = computed(() => detectCardNetwork(card.number));
const networkLabel = computed(() => cardNetworkLabel[network.value]);
const digits = computed(() => card.number.replace(/\D/g, ""));
const last4 = computed(() => digits.value.slice(-4));
const cvvLength = computed(() => (network.value === "amex" ? 4 : 3));

const numberDisplay = computed({
        get: () => formatCardNumber(card.number),
        set: (value: string) => {
                card.number = value.replace(/\D/g, "").slice(0, 19);
        },
});

const expiryDisplay = computed({
        get: () => card.expiry,
        set: (value: string) => {
                card.expiry = formatExpiry(value);
        },
});

const cvvDisplay = computed({
        get: () => card.cvv,
        set: (value: string) => {
                card.cvv = value.replace(/\D/g, "").slice(0, 4);
        },
});

const errors = computed<Record<string, string>>(() => {
        const result: Record<string, string> = {};
        if (!luhnValid(card.number)) result.number = "Enter a valid card number.";
        if (!expiryValid(card.expiry)) result.expiry = "Use a future expiry date in MM/YY format.";
        if (!new RegExp(`^\\d{${cvvLength.value}}$`).test(card.cvv)) {
                result.cvv = `Enter the ${cvvLength.value}-digit security code.`;
        }
        if (card.name.trim().length < 3) result.name = "Enter the name printed on the card.";
        return result;
});

const valid = computed(() => Object.keys(errors.value).length === 0);

watch(valid, value => emit("update:valid", value), { immediate: true });

function hasInput(field: CardField) {
        switch (field) {
                case "number":
                        return card.number.length > 0;
                case "expiry":
                        return card.expiry.length > 0;
                case "cvv":
                        return card.cvv.length > 0;
                case "name":
                        return card.name.trim().length > 0;
        }
}

const visibleErrors = computed<Record<string, string>>(() => {
        if (attempted.value) return errors.value;
        const result: Record<string, string> = {};
        (Object.keys(touched) as CardField[]).forEach((field) => {
                const message = errors.value[field];
                if ((touched[field] || hasInput(field)) && message) result[field] = message;
        });
        return result;
});

function validate() {
        attempted.value = true;
        return valid.value;
}

function getSummary() {
        if (!last4.value) return "Card";
        return `${networkLabel.value} •••• ${last4.value}`;
}

defineExpose({ validate, getSummary });
</script>

<template>
        <div class="grid gap-4">
                <div class="flex flex-wrap items-center justify-between gap-2">
                        <p class="flex items-center gap-2 text-sm font-semibold">
                                <CreditCardIcon class="h-4 w-4 text-primary" />
                                Card details
                        </p>
                        <Badge variant="outline" class="gap-1.5 rounded-full px-2.5 py-0.5 text-[11px]">
                                <span
                                        :class="
                                                cn(
                                                        'size-1.5 rounded-full',
                                                        network === 'visa' && 'bg-chart-5',
                                                        network === 'mastercard' && 'bg-warning',
                                                        network === 'amex' && 'bg-chart-3',
                                                        network === 'discover' && 'bg-primary',
                                                        network === 'unknown' && 'bg-muted-foreground',
                                                )
                                        "
                                />
                                {{ networkLabel }}
                        </Badge>
                </div>

                <div class="grid gap-1.5">
                        <Label for="card-number">Card number</Label>
                        <div class="relative">
                                <Input
                                        id="card-number"
                                        v-model="numberDisplay"
                                        inputmode="numeric"
                                        autocomplete="cc-number"
                                        placeholder="1234 5678 9012 3456"
                                        class="h-11 rounded-lg pr-20 font-mono tracking-wide"
                                        :aria-invalid="!!visibleErrors.number"
                                        aria-describedby="card-number-error"
                                        @blur="touched.number = true"
                                />
                                <span class="pointer-events-none absolute inset-y-0 right-3 flex items-center text-[10px] font-bold uppercase tracking-wide text-muted-foreground">
                                        {{ network === "unknown" ? "Card" : networkLabel }}
                                </span>
                        </div>
                        <p v-if="visibleErrors.number" id="card-number-error" class="text-xs text-destructive">{{ visibleErrors.number }}</p>
                </div>

                <div class="grid gap-3 sm:grid-cols-2">
                        <div class="grid gap-1.5">
                                <Label for="card-expiry">Expiry date</Label>
                                <Input
                                        id="card-expiry"
                                        v-model="expiryDisplay"
                                        inputmode="numeric"
                                        autocomplete="cc-exp"
                                        placeholder="MM/YY"
                                        maxlength="5"
                                        class="h-11 rounded-lg font-mono"
                                        :aria-invalid="!!visibleErrors.expiry"
                                        @blur="touched.expiry = true"
                                />
                                <p v-if="visibleErrors.expiry" class="text-xs text-destructive">{{ visibleErrors.expiry }}</p>
                        </div>
                        <div class="grid gap-1.5">
                                <Label for="card-cvv">Security code</Label>
                                <Input
                                        id="card-cvv"
                                        v-model="cvvDisplay"
                                        inputmode="numeric"
                                        autocomplete="cc-csc"
                                        :placeholder="network === 'amex' ? '4 digits' : '3 digits'"
                                        :maxlength="cvvLength"
                                        class="h-11 rounded-lg font-mono"
                                        :aria-invalid="!!visibleErrors.cvv"
                                        @blur="touched.cvv = true"
                                />
                                <p v-if="visibleErrors.cvv" class="text-xs text-destructive">{{ visibleErrors.cvv }}</p>
                        </div>
                </div>

                <div class="grid gap-1.5">
                        <Label for="card-name">Cardholder name</Label>
                        <Input
                                id="card-name"
                                v-model="card.name"
                                autocomplete="cc-name"
                                placeholder="As printed on the card"
                                class="h-11 rounded-lg"
                                :aria-invalid="!!visibleErrors.name"
                                @blur="touched.name = true"
                        />
                        <p v-if="visibleErrors.name" class="text-xs text-destructive">{{ visibleErrors.name }}</p>
                </div>

                <div class="flex items-center justify-between gap-3 rounded-xl bg-secondary/60 px-4 py-3">
                        <div>
                                <Label for="save-card" class="cursor-pointer text-sm font-medium">Save this card</Label>
                                <p class="text-[11px] text-muted-foreground">Stored securely with our payment partner.</p>
                        </div>
                        <Switch id="save-card" v-model="checkout.draft.saveCard" />
                </div>

                <p class="flex items-center gap-1.5 text-[11px] text-muted-foreground">
                        <LockIcon class="h-3.5 w-3.5 text-chart-3" />
                        Card details are encrypted in transit and never stored on this device.
                        <ShieldCheckIcon class="ml-auto h-3.5 w-3.5 text-chart-3" />
                </p>
        </div>
</template>
