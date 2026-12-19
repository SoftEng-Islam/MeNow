<script setup lang="ts">
import { CopyIcon, ReceiptTextIcon } from "lucide-vue-next";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { phoneValid } from "~/lib/checkout";

const checkout = useCheckoutStore();

const emit = defineEmits<{ "update:valid": [boolean] }>();

const attempted = ref(false);

const requiredFields = ["name", "line1", "city", "governorate", "country"] as const;

const errors = computed<Record<string, string>>(() => {
        const result: Record<string, string> = {};
        if (checkout.draft.billingSameAsShipping) return result;
        const billing = checkout.draft.billing;
        if (!billing.name.trim()) result.name = "Enter the name on the billing address.";
        if (!billing.line1.trim()) result.line1 = "Enter a billing street address.";
        if (!billing.city.trim()) result.city = "Enter a city.";
        if (!billing.governorate.trim()) result.governorate = "Enter a governorate or state.";
        if (!billing.country.trim()) result.country = "Enter a country.";
        return result;
});

const valid = computed(() => {
        if (checkout.draft.billingSameAsShipping) {
                return requiredFields.every(field => !!checkout.selectedAddress[field]?.trim()) && phoneValid(checkout.selectedAddress.phone);
        }
        return Object.keys(errors.value).length === 0;
});

watch(valid, value => emit("update:valid", value), { immediate: true });

const visibleErrors = computed(() => (attempted.value ? errors.value : {}));

function copyShipping() {
        const address = checkout.selectedAddress;
        checkout.draft.billing = {
                name: address.name,
                line1: address.line1,
                line2: address.line2,
                city: address.city,
                governorate: address.governorate,
                country: address.country,
                postalCode: checkout.draft.billing.postalCode,
        };
}

function validate() {
        attempted.value = true;
        return valid.value;
}

defineExpose({ validate });
</script>

<template>
        <section aria-labelledby="billing-address-heading" class="rounded-2xl border border-border bg-card p-4 sm:p-5">
                <h2 id="billing-address-heading" class="flex items-center gap-2 font-heading text-base font-bold">
                        <ReceiptTextIcon class="h-4 w-4 text-primary" />
                        Billing address
                </h2>

                <div class="mt-3 flex items-center gap-2.5">
                        <Checkbox id="billing-same" v-model="checkout.draft.billingSameAsShipping" />
                        <Label for="billing-same" class="cursor-pointer text-sm font-normal">Same as shipping address</Label>
                </div>

                <div v-auto-animate>
                        <p v-if="checkout.draft.billingSameAsShipping" class="mt-2 rounded-xl bg-secondary/60 px-4 py-3 text-xs leading-relaxed text-muted-foreground">
                                {{ checkout.selectedAddress.name }} · {{ checkout.selectedAddress.line1 }},
                                {{ checkout.selectedAddress.city }}, {{ checkout.selectedAddress.governorate }},
                                {{ checkout.selectedAddress.country }}
                        </p>

                        <div v-else class="mt-4 grid gap-3">
                                <div class="flex justify-end">
                                        <Button type="button" variant="ghost" size="sm" class="h-8 rounded-full text-xs" @click="copyShipping">
                                                <CopyIcon class="mr-1.5 h-3.5 w-3.5" /> Copy shipping details
                                        </Button>
                                </div>

                                <div class="grid gap-3 sm:grid-cols-2">
                                        <div class="grid gap-1.5">
                                                <Label for="billing-name">Full name</Label>
                                                <Input id="billing-name" v-model="checkout.draft.billing.name" autocomplete="billing name" class="rounded-lg" />
                                                <p v-if="visibleErrors.name" class="text-xs text-destructive">{{ visibleErrors.name }}</p>
                                        </div>
                                        <div class="grid gap-1.5">
                                                <Label for="billing-country">Country</Label>
                                                <Input id="billing-country" v-model="checkout.draft.billing.country" autocomplete="billing country-name" class="rounded-lg" />
                                                <p v-if="visibleErrors.country" class="text-xs text-destructive">{{ visibleErrors.country }}</p>
                                        </div>
                                </div>

                                <div class="grid gap-1.5">
                                        <Label for="billing-line1">Street address</Label>
                                        <Input id="billing-line1" v-model="checkout.draft.billing.line1" autocomplete="billing address-line1" class="rounded-lg" />
                                        <p v-if="visibleErrors.line1" class="text-xs text-destructive">{{ visibleErrors.line1 }}</p>
                                </div>

                                <div class="grid gap-3 sm:grid-cols-2">
                                        <div class="grid gap-1.5">
                                                <Label for="billing-line2">Apartment, area <span class="font-normal text-muted-foreground">(optional)</span></Label>
                                                <Input id="billing-line2" v-model="checkout.draft.billing.line2" autocomplete="billing address-line2" class="rounded-lg" />
                                        </div>
                                        <div class="grid gap-1.5">
                                                <Label for="billing-city">City</Label>
                                                <Input id="billing-city" v-model="checkout.draft.billing.city" autocomplete="billing address-level2" class="rounded-lg" />
                                                <p v-if="visibleErrors.city" class="text-xs text-destructive">{{ visibleErrors.city }}</p>
                                        </div>
                                </div>

                                <div class="grid gap-3 sm:grid-cols-2">
                                        <div class="grid gap-1.5">
                                                <Label for="billing-governorate">Governorate / state</Label>
                                                <Input id="billing-governorate" v-model="checkout.draft.billing.governorate" autocomplete="billing address-level1" class="rounded-lg" />
                                                <p v-if="visibleErrors.governorate" class="text-xs text-destructive">{{ visibleErrors.governorate }}</p>
                                        </div>
                                        <div class="grid gap-1.5">
                                                <Label for="billing-postal">Postal code <span class="font-normal text-muted-foreground">(optional)</span></Label>
                                                <Input id="billing-postal" v-model="checkout.draft.billing.postalCode" inputmode="numeric" autocomplete="billing postal-code" class="rounded-lg" />
                                        </div>
                                </div>
                        </div>
                </div>
        </section>
</template>
