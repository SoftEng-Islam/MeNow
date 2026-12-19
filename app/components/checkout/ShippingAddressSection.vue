<script setup lang="ts">
import {
        BadgeCheckIcon,
        LogInIcon,
        MapPinIcon,
        MessageSquareTextIcon,
        PencilIcon,
        PlusIcon,
        ShieldCheckIcon,
        Trash2Icon,
} from "lucide-vue-next";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
        Dialog,
        DialogContent,
        DialogDescription,
        DialogFooter,
        DialogHeader,
        DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { phoneValid } from "~/lib/checkout";
import type { CheckoutAddress } from "~/stores/checkout";

const checkout = useCheckoutStore();
const auth = useAuthStore();
const toast = useToast();

const emit = defineEmits<{ "update:valid": [boolean] }>();

const attempted = ref(false);
const dialogOpen = ref(false);
const editingId = ref<string | null>(null);
const dialogAttempted = ref(false);

const form = reactive<CheckoutAddress>({
        id: "new",
        label: "Home",
        name: "",
        phone: "",
        line1: "",
        line2: "",
        city: "",
        governorate: "",
        country: "Egypt",
});

const requiredFields = ["name", "phone", "line1", "city", "governorate", "country"] as const;

const formErrors = computed<Record<string, string>>(() => {
        const errors: Record<string, string> = {};
        if (!form.name.trim()) errors.name = "Enter the recipient’s full name.";
        if (!form.phone.trim()) errors.phone = "Enter a mobile number for delivery updates.";
        else if (!phoneValid(form.phone)) errors.phone = "That phone number looks too short.";
        if (!form.line1.trim()) errors.line1 = "Enter a street address.";
        if (!form.city.trim()) errors.city = "Enter a city or district.";
        if (!form.governorate.trim()) errors.governorate = "Enter a governorate or state.";
        if (!form.country.trim()) errors.country = "Select a country.";
        return errors;
});

const selectedAddress = computed(() => checkout.selectedAddress);

const selectedValid = computed(() => {
        const address = selectedAddress.value;
        if (!address) return false;
        return requiredFields.every(field => !!address[field]?.trim()) && phoneValid(address.phone);
});

const visibleErrors = computed<Record<string, string>>(() => {
        if (!attempted.value) return {};
        const errors: Record<string, string> = {};
        if (!selectedAddress.value.name.trim()) errors.name = "Enter the recipient’s full name.";
        if (!selectedAddress.value.phone.trim()) errors.phone = "Enter a mobile number for delivery updates.";
        else if (!phoneValid(selectedAddress.value.phone)) errors.phone = "That phone number looks too short.";
        if (!selectedAddress.value.line1.trim()) errors.line1 = "Enter a street address.";
        if (!selectedAddress.value.city.trim()) errors.city = "Enter a city or district.";
        if (!selectedAddress.value.governorate.trim()) errors.governorate = "Enter a governorate or state.";
        if (!selectedAddress.value.country.trim()) errors.country = "Select a country.";
        return errors;
});

watch(selectedValid, value => emit("update:valid", value), { immediate: true });

function openAdd() {
        editingId.value = null;
        dialogAttempted.value = false;
        Object.assign(form, {
                id: "new",
                label: "Home",
                name: auth.user?.name ?? "",
                phone: "",
                line1: "",
                line2: "",
                city: "",
                governorate: "",
                country: "Egypt",
        });
        dialogOpen.value = true;
}

function openEdit(address: CheckoutAddress) {
        editingId.value = address.id;
        dialogAttempted.value = false;
        Object.assign(form, { ...address });
        dialogOpen.value = true;
}

function saveAddress() {
        dialogAttempted.value = true;
        if (Object.keys(formErrors.value).length > 0) return;

        if (editingId.value) {
                const index = checkout.draft.addresses.findIndex(a => a.id === editingId.value);
                if (index !== -1) {
                        checkout.draft.addresses[index] = { ...form, id: editingId.value };
                        checkout.selectAddress(editingId.value);
                }
                toast.add({ title: "Address updated", description: `${form.label} is ready for this order.` });
        } else {
                checkout.draft.newAddress = { ...form, id: "new" };
                const saved = checkout.saveNewAddress();
                toast.add({ title: "Address saved", description: `${saved.label} added to your address book.` });
        }
        dialogOpen.value = false;
}

function removeAddress(address: CheckoutAddress) {
        checkout.removeAddress(address.id);
        toast.add({ title: "Address removed", description: `${address.label} was removed.` });
}

function verifyPhone() {
        if (!phoneValid(selectedAddress.value.phone)) {
                attempted.value = true;
                return;
        }
        checkout.draft.phoneVerified = true;
        toast.add({
                title: "Phone verified",
                description: `We’ll text delivery updates to ${selectedAddress.value.phone}.`,
        });
}

function validate() {
        attempted.value = true;
        return selectedValid.value;
}

defineExpose({ validate });
</script>

<template>
        <section aria-labelledby="shipping-address-heading" class="rounded-2xl border border-border bg-card p-4 sm:p-6">
                <div class="flex flex-wrap items-start justify-between gap-3">
                        <div>
                                <h2 id="shipping-address-heading" class="flex items-center gap-2 font-heading text-lg font-bold">
                                        <span class="grid size-6 place-content-center rounded-full bg-primary/10 text-xs font-bold text-primary">1</span>
                                        Shipping address
                                </h2>
                                <p class="mt-1 text-sm text-muted-foreground">Where should we send your kicks?</p>
                        </div>
                        <Badge variant="secondary" class="gap-1.5 rounded-full px-3 py-1">
                                <MapPinIcon class="h-3.5 w-3.5" />
                                {{ checkout.draft.deliveryMethod === "pickup" ? "Pickup point" : "Delivery" }}
                        </Badge>
                </div>

                <div
                        v-if="!auth.isLoggedIn"
                        class="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-primary/10 px-4 py-3 text-sm"
                >
                        <span class="flex items-center gap-2">
                                <ShieldCheckIcon class="h-4 w-4 text-primary" />
                                You’re checking out as a guest.
                        </span>
                        <NuxtLink to="/auth/signin" class="inline-flex items-center gap-1.5 font-semibold text-primary hover:underline">
                                <LogInIcon class="h-4 w-4" /> Sign in for saved addresses
                        </NuxtLink>
                </div>
                <p v-else class="mt-3 text-xs text-muted-foreground">
                        Signed in as <span class="font-medium text-foreground">{{ auth.user?.email }}</span> ·
                        <NuxtLink to="/addresses" class="text-primary hover:underline">Manage addresses</NuxtLink>
                </p>

                <div v-auto-animate class="mt-5 grid gap-3 sm:grid-cols-2">
                        <button
                                v-for="address in checkout.draft.addresses"
                                :key="address.id"
                                type="button"
                                role="radio"
                                :aria-checked="checkout.selectedAddressId === address.id"
                                :class="
                                        cn(
                                                'group relative flex flex-col rounded-xl border p-4 text-start transition-colors',
                                                checkout.selectedAddressId === address.id
                                                        ? 'border-primary bg-primary/10 ring-1 ring-primary'
                                                        : 'border-border bg-background hover:border-primary/40',
                                        )
                                "
                                @click="checkout.selectAddress(address.id)"
                        >
                                <span class="flex items-center gap-2">
                                        <span
                                                :class="
                                                        cn(
                                                                'grid size-4 shrink-0 place-content-center rounded-full border',
                                                                checkout.selectedAddressId === address.id
                                                                        ? 'border-primary bg-primary text-primary-foreground'
                                                                        : 'border-border',
                                                        )
                                                "
                                        >
                                                <span v-if="checkout.selectedAddressId === address.id" class="size-1.5 rounded-full bg-primary-foreground" />
                                        </span>
                                        <span class="text-sm font-semibold">{{ address.label }}</span>
                                        <Badge v-if="address.isDefault" variant="outline" class="ml-1 rounded-full px-2 py-0 text-[10px]">Default</Badge>
                                        <span class="ml-auto flex items-center gap-1">
                                                <span
                                                        class="grid size-7 place-content-center rounded-full text-muted-foreground opacity-0 transition-opacity hover:bg-accent hover:text-foreground group-hover:opacity-100 focus-visible:opacity-100"
                                                        role="button"
                                                        tabindex="0"
                                                        aria-label="Edit address"
                                                        @click.stop="openEdit(address)"
                                                        @keydown.enter.stop="openEdit(address)"
                                                >
                                                        <PencilIcon class="h-3.5 w-3.5" />
                                                </span>
                                                <span
                                                        v-if="!address.isDefault"
                                                        class="grid size-7 place-content-center rounded-full text-muted-foreground opacity-0 transition-opacity hover:bg-destructive/10 hover:text-destructive group-hover:opacity-100 focus-visible:opacity-100"
                                                        role="button"
                                                        tabindex="0"
                                                        aria-label="Remove address"
                                                        @click.stop="removeAddress(address)"
                                                        @keydown.enter.stop="removeAddress(address)"
                                                >
                                                        <Trash2Icon class="h-3.5 w-3.5" />
                                                </span>
                                        </span>
                                </span>
                                <span class="mt-2 text-sm font-medium">{{ address.name }}</span>
                                <span class="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                                        {{ address.line1 }}<template v-if="address.line2">, {{ address.line2 }}</template><br >
                                        {{ address.city }}, {{ address.governorate }} · {{ address.country }}
                                </span>
                                <span class="mt-1 text-xs text-muted-foreground">{{ address.phone }}</span>
                        </button>

                        <button
                                type="button"
                                class="flex min-h-32 flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-border p-4 text-sm font-medium text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
                                @click="openAdd"
                        >
                                <PlusIcon class="h-5 w-5" />
                                Add a new address
                        </button>
                </div>

                <div v-auto-animate class="mt-3">
                        <p v-if="visibleErrors.name" class="text-xs text-destructive">{{ visibleErrors.name }}</p>
                        <p v-if="visibleErrors.phone" class="text-xs text-destructive">{{ visibleErrors.phone }}</p>
                        <p v-if="visibleErrors.line1" class="text-xs text-destructive">{{ visibleErrors.line1 }}</p>
                        <p v-if="visibleErrors.city" class="text-xs text-destructive">{{ visibleErrors.city }}</p>
                        <p v-if="visibleErrors.governorate" class="text-xs text-destructive">{{ visibleErrors.governorate }}</p>
                </div>

                <!-- phone verification -->
                <div class="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-secondary/60 px-4 py-3">
                        <p class="flex items-center gap-2 text-xs text-muted-foreground">
                                <ShieldCheckIcon class="h-4 w-4 text-chart-3" />
                                <span v-if="checkout.draft.phoneVerified" class="font-medium text-chart-3">Phone verified — delivery updates are on.</span>
                                <span v-else>We’ll send a one-time code to your phone before dispatch.</span>
                        </p>
                        <Button
                                v-if="!checkout.draft.phoneVerified"
                                variant="outline"
                                size="sm"
                                class="h-8 rounded-full text-xs"
                                @click="verifyPhone"
                        >
                                <BadgeCheckIcon class="mr-1.5 h-3.5 w-3.5" /> Verify phone
                        </Button>
                        <Badge v-else variant="secondary" class="gap-1 rounded-full bg-chart-3/15 px-3 py-1 text-chart-3">
                                <BadgeCheckIcon class="h-3.5 w-3.5" /> Verified
                        </Badge>
                </div>

                <!-- delivery instructions -->
                <div class="mt-5">
                        <Label for="delivery-instructions" class="flex items-center gap-1.5">
                                <MessageSquareTextIcon class="h-4 w-4 text-muted-foreground" />
                                Delivery instructions <span class="font-normal text-muted-foreground">(optional)</span>
                        </Label>
                        <Textarea
                                id="delivery-instructions"
                                v-model="checkout.draft.deliveryInstructions"
                                maxlength="200"
                                placeholder="Gate code, landmark, preferred drop-off spot…"
                                class="mt-2 min-h-20 rounded-xl"
                        />
                        <p class="mt-1 text-end text-[11px] text-muted-foreground">
                                {{ checkout.draft.deliveryInstructions.length }}/200
                        </p>
                </div>

                <!-- add / edit address dialog -->
                <Dialog v-model:open="dialogOpen">
                        <DialogContent class="max-h-[90vh] overflow-y-auto sm:max-w-lg">
                                <DialogHeader>
                                        <DialogTitle>{{ editingId ? "Edit address" : "Add a new address" }}</DialogTitle>
                                        <DialogDescription>Saved addresses are available at checkout next time.</DialogDescription>
                                </DialogHeader>

                                <form class="grid gap-4" @submit.prevent="saveAddress">
                                        <div class="grid gap-3 sm:grid-cols-2">
                                                <div class="grid gap-1.5">
                                                        <Label for="address-label">Label</Label>
                                                        <Input id="address-label" v-model="form.label" placeholder="Home, Work…" class="rounded-lg" />
                                                </div>
                                                <div class="grid gap-1.5">
                                                        <Label for="address-country">Country</Label>
                                                        <Input id="address-country" v-model="form.country" class="rounded-lg" />
                                                        <p v-if="dialogAttempted && formErrors.country" class="text-xs text-destructive">{{ formErrors.country }}</p>
                                                </div>
                                        </div>

                                        <div class="grid gap-3 sm:grid-cols-2">
                                                <div class="grid gap-1.5">
                                                        <Label for="address-name">Full name</Label>
                                                        <Input id="address-name" v-model="form.name" autocomplete="name" class="rounded-lg" />
                                                        <p v-if="dialogAttempted && formErrors.name" class="text-xs text-destructive">{{ formErrors.name }}</p>
                                                </div>
                                                <div class="grid gap-1.5">
                                                        <Label for="address-phone">Mobile number</Label>
                                                        <Input id="address-phone" v-model="form.phone" type="tel" autocomplete="tel" placeholder="+20 100 000 0000" class="rounded-lg" />
                                                        <p v-if="dialogAttempted && formErrors.phone" class="text-xs text-destructive">{{ formErrors.phone }}</p>
                                                </div>
                                        </div>

                                        <div class="grid gap-1.5">
                                                <Label for="address-line1">Street address</Label>
                                                <Input id="address-line1" v-model="form.line1" autocomplete="address-line1" class="rounded-lg" />
                                                <p v-if="dialogAttempted && formErrors.line1" class="text-xs text-destructive">{{ formErrors.line1 }}</p>
                                        </div>

                                        <div class="grid gap-3 sm:grid-cols-2">
                                                <div class="grid gap-1.5">
                                                        <Label for="address-line2">Apartment, area <span class="font-normal text-muted-foreground">(optional)</span></Label>
                                                        <Input id="address-line2" v-model="form.line2" autocomplete="address-line2" class="rounded-lg" />
                                                </div>
                                                <div class="grid gap-1.5">
                                                        <Label for="address-city">City / district</Label>
                                                        <Input id="address-city" v-model="form.city" autocomplete="address-level2" class="rounded-lg" />
                                                        <p v-if="dialogAttempted && formErrors.city" class="text-xs text-destructive">{{ formErrors.city }}</p>
                                                </div>
                                        </div>

                                        <div class="grid gap-1.5">
                                                <Label for="address-governorate">Governorate / state</Label>
                                                <Input id="address-governorate" v-model="form.governorate" autocomplete="address-level1" class="rounded-lg" />
                                                <p v-if="dialogAttempted && formErrors.governorate" class="text-xs text-destructive">{{ formErrors.governorate }}</p>
                                        </div>

                                        <DialogFooter class="mt-1 gap-2">
                                                <Button type="button" variant="ghost" class="rounded-full" @click="dialogOpen = false">Cancel</Button>
                                                <Button type="submit" class="rounded-full">{{ editingId ? "Save changes" : "Save address" }}</Button>
                                        </DialogFooter>
                                </form>
                        </DialogContent>
                </Dialog>
        </section>
</template>
