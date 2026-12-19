import { defineStore, skipHydrate } from "pinia";
import { formatEtaDate, formatEtaRange, roundMoney } from "~/lib/checkout";
import type { ShoeTint } from "~/lib/shoes";

export type CheckoutStep = "shipping" | "payment" | "review";
export type DeliveryMethodId = "standard" | "express" | "pickup";
export type PaymentMethodId = "card" | "cod" | "installments" | "wallet";

export interface CheckoutAddress {
        id: string;
        label: string;
        name: string;
        phone: string;
        line1: string;
        line2: string;
        city: string;
        governorate: string;
        country: string;
        isDefault?: boolean;
}

export interface BillingAddress {
        name: string;
        line1: string;
        line2: string;
        city: string;
        governorate: string;
        country: string;
        postalCode: string;
}

export interface DeliveryOption {
        id: DeliveryMethodId;
        label: string;
        description: string;
        etaLabel: string;
        etaDays: readonly [number, number];
}

export interface PaymentOption {
        id: PaymentMethodId;
        label: string;
        description: string;
}

export type PromoKind = "percent" | "fixed" | "shipping";

export interface PromoDefinition {
        code: string;
        label: string;
        description: string;
        kind: PromoKind;
        value?: number;
        minSubtotal?: number;
}

export interface CheckoutOrderItem {
        productId: string;
        name: string;
        size: number;
        qty: number;
        price: number;
        colorway?: string;
        tint: ShoeTint;
        image?: string;
}

export interface PlacedOrder {
        id: string;
        placedAt: string;
        items: CheckoutOrderItem[];
        subtotal: number;
        shipping: number;
        codFee: number;
        discount: number;
        tax: number;
        walletCredit: number;
        total: number;
        paymentMethod: PaymentMethodId;
        paymentLabel: string;
        deliveryLabel: string;
        deliveryEta: string;
        promoCode: string | null;
        address: CheckoutAddress;
}

interface CheckoutDraft {
        addresses: CheckoutAddress[];
        selectedAddressId: string;
        newAddress: CheckoutAddress;
        deliveryInstructions: string;
        deliveryMethod: DeliveryMethodId;
        paymentMethod: PaymentMethodId;
        installmentMonths: number;
        saveCard: boolean;
        promoCode: string | null;
        walletApplied: boolean;
        walletAmount: number;
        billingSameAsShipping: boolean;
        billing: BillingAddress;
        phoneVerified: boolean;
}

export const WALLET_BALANCE = 85;
export const COD_FEE = 5;
export const TAX_RATE = 0.08;
export const FREE_SHIPPING_THRESHOLD = 100;
export const STANDARD_SHIPPING_FEE = 9.95;
export const EXPRESS_SHIPPING_FEE = 19.95;

export const deliveryOptions: DeliveryOption[] = [
        {
                id: "standard",
                label: "Standard delivery",
                description: "Tracked and carbon-neutral",
                etaLabel: "4–6 business days",
                etaDays: [4, 6],
        },
        {
                id: "express",
                label: "Express next-day",
                description: "Order before 6 PM today",
                etaLabel: "Tomorrow before 9 PM",
                etaDays: [1, 1],
        },
        {
                id: "pickup",
                label: "Store / locker pickup",
                description: "Collect from a MeNow point near you",
                etaLabel: "Ready in 2 hours",
                etaDays: [0, 0],
        },
];

export const paymentOptions: PaymentOption[] = [
        {
                id: "card",
                label: "Credit / debit card",
                description: "Visa, Mastercard, Amex and Meeza",
        },
        {
                id: "cod",
                label: "Cash on delivery",
                description: "Pay the courier when your order arrives",
        },
        {
                id: "installments",
                label: "Installments / Pay later",
                description: "Split your order into easy monthly payments",
        },
        {
                id: "wallet",
                label: "MeNow Wallet",
                description: "Use your saved balance and credits",
        },
];

export const installmentPlans = [
        { months: 3, apr: 0 },
        { months: 6, apr: 0 },
        { months: 12, apr: 4.9 },
];

export const checkoutPromos: Record<string, PromoDefinition> = {
        WELCOME10: {
                code: "WELCOME10",
                label: "10% off your first order",
                description: "First-order welcome offer",
                kind: "percent",
                value: 10,
        },
        MENOW15: {
                code: "MENOW15",
                label: "15% off orders over $150",
                description: "Spend $150 or more",
                kind: "percent",
                value: 15,
                minSubtotal: 150,
        },
        SOLE20: {
                code: "SOLE20",
                label: "$20 off orders over $120",
                description: "Footwear only",
                kind: "fixed",
                value: 20,
                minSubtotal: 120,
        },
        FREESHIP: {
                code: "FREESHIP",
                label: "Free standard shipping",
                description: "No minimum spend",
                kind: "shipping",
        },
};

const seedAddresses = (): CheckoutAddress[] => [
        {
                id: "addr-home",
                label: "Home",
                name: "Ahmed Hassan",
                phone: "+20 100 234 5678",
                line1: "12 Ahmed Orabi St, Apt 4B",
                line2: "Zamalek",
                city: "Cairo",
                governorate: "Cairo",
                country: "Egypt",
                isDefault: true,
        },
        {
                id: "addr-work",
                label: "Work",
                name: "Ahmed Hassan",
                phone: "+20 100 234 5678",
                line1: "Touristic Zone, Building C, Office 210",
                line2: "",
                city: "New Cairo",
                governorate: "Cairo",
                country: "Egypt",
        },
];

const emptyAddress = (): CheckoutAddress => ({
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

const emptyBilling = (): BillingAddress => ({
        name: "",
        line1: "",
        line2: "",
        city: "",
        governorate: "",
        country: "Egypt",
        postalCode: "",
});

const createDraft = (): CheckoutDraft => ({
        addresses: seedAddresses(),
        selectedAddressId: "addr-home",
        newAddress: emptyAddress(),
        deliveryInstructions: "",
        deliveryMethod: "standard",
        paymentMethod: "card",
        installmentMonths: 3,
        saveCard: true,
        promoCode: null,
        walletApplied: false,
        walletAmount: 0,
        billingSameAsShipping: true,
        billing: emptyBilling(),
        phoneVerified: false,
});

export const useCheckoutStore = defineStore("checkout", () => {
        const cart = useCartStore();
        const auth = useAuthStore();
        const notifications = useNotificationsStore();

        const draft = skipHydrate(
                useLocalStorage<CheckoutDraft>("menow-checkout-draft", createDraft, {
                        mergeDefaults: true,
                }),
        );
        const lastOrder = skipHydrate(
                useLocalStorage<PlacedOrder | null>("menow-checkout-last-order", null, {
                        serializer: {
                                read: (raw: string) => {
                                        if (!raw || raw === "null") return null;
                                        try {
                                                return JSON.parse(raw) as PlacedOrder;
                                        } catch {
                                                return null;
                                        }
                                },
                                write: (value: PlacedOrder | null) => JSON.stringify(value),
                        },
                }),
        );
        function readPlacedOrders(): PlacedOrder[] {
                if (!import.meta.client) return [];
                try {
                        const raw = localStorage.getItem("menow-placed-orders");
                        if (!raw) return [];
                        const parsed = JSON.parse(raw) as PlacedOrder[];
                        return Array.isArray(parsed) ? parsed : [];
                } catch {
                        return [];
                }
        }

        // skipHydrate keeps Pinia's SSR state from clobbering the stored orders.
        const placedOrders = skipHydrate(ref<PlacedOrder[]>(readPlacedOrders()));

        const step = ref<CheckoutStep>("shipping");
        const submitting = ref(false);

        function syncPlacedOrders() {
                placedOrders.value = readPlacedOrders();
        }

        function persistPlacedOrders() {
                if (!import.meta.client) return;
                try {
                        localStorage.setItem("menow-placed-orders", JSON.stringify(placedOrders.value));
                } catch {
                        // Storage can be unavailable in private mode; keep the in-memory list.
                }
        }

        /* ---------------------------------------------------------------- */
        /* Address                                                          */
        /* ---------------------------------------------------------------- */
        const selectedAddress = computed<CheckoutAddress>(() => {
                const saved = draft.value.addresses.find(a => a.id === draft.value.selectedAddressId);
                return saved ?? draft.value.newAddress;
        });

        const isNewAddress = computed(() => !draft.value.addresses.some(a => a.id === draft.value.selectedAddressId));

        function selectAddress(id: string) {
                draft.value.selectedAddressId = id;
        }

        function useNewAddress() {
                draft.value.selectedAddressId = "new";
        }

        function saveNewAddress() {
                const address: CheckoutAddress = {
                        ...draft.value.newAddress,
                        id: `addr-${Date.now()}`,
                        isDefault: draft.value.addresses.length === 0,
                };
                draft.value.addresses.push(address);
                draft.value.selectedAddressId = address.id;
                draft.value.newAddress = emptyAddress();
                return address;
        }

        function removeAddress(id: string) {
                draft.value.addresses = draft.value.addresses.filter(a => a.id !== id);
                if (draft.value.selectedAddressId === id) {
                        draft.value.selectedAddressId = draft.value.addresses[0]?.id ?? "new";
                }
        }

        function prefillFromUser() {
                if (!auth.user) return;
                if (!draft.value.newAddress.name) draft.value.newAddress.name = auth.user.name ?? "";
        }

        /* ---------------------------------------------------------------- */
        /* Delivery                                                         */
        /* ---------------------------------------------------------------- */
        const selectedDelivery = computed(
                () => deliveryOptions.find(o => o.id === draft.value.deliveryMethod) ?? deliveryOptions[0]!,
        );

        const deliveryEtaLabel = computed(() => selectedDelivery.value.etaLabel);

        const deliveryEtaDate = computed(() => {
                const [from, to] = selectedDelivery.value.etaDays;
                return from === to ? formatEtaDate(from) : formatEtaRange(from, to);
        });

        function setDeliveryMethod(id: DeliveryMethodId) {
                draft.value.deliveryMethod = id;
        }

        /* ---------------------------------------------------------------- */
        /* Promo                                                            */
        /* ---------------------------------------------------------------- */
        const appliedPromo = computed(() =>
                draft.value.promoCode ? checkoutPromos[draft.value.promoCode] ?? null : null,
        );

        const suggestedPromo = computed(() => {
                if (appliedPromo.value) return null;
                return checkoutPromos.WELCOME10 ?? null;
        });

        const discount = computed(() => {
                const promo = appliedPromo.value;
                if (!promo) return 0;
                if (promo.minSubtotal && cart.subtotal < promo.minSubtotal) return 0;
                if (promo.kind === "percent") return roundMoney(cart.subtotal * ((promo.value ?? 0) / 100));
                if (promo.kind === "fixed") return roundMoney(Math.min(promo.value ?? 0, cart.subtotal));
                return 0;
        });

        function applyPromo(rawCode: string): { ok: boolean; message: string } {
                const code = rawCode.trim().toUpperCase();
                if (!code) return { ok: false, message: "Enter a promo code first." };
                const promo = checkoutPromos[code];
                if (!promo) return { ok: false, message: "That code isn’t valid or has expired." };
                if (promo.minSubtotal && cart.subtotal < promo.minSubtotal) {
                        const missing = roundMoney(promo.minSubtotal - cart.subtotal);
                        return {
                                ok: false,
                                message: `Add ${missing.toFixed(2)} USD more to unlock ${code}.`,
                        };
                }
                draft.value.promoCode = code;
                return { ok: true, message: `${code} applied — ${promo.label}.` };
        }

        function removePromo() {
                draft.value.promoCode = null;
        }

        /* ---------------------------------------------------------------- */
        /* Payment                                                          */
        /* ---------------------------------------------------------------- */
        function setPaymentMethod(id: PaymentMethodId) {
                draft.value.paymentMethod = id;
                if (id !== "wallet") {
                        draft.value.walletApplied = false;
                        draft.value.walletAmount = 0;
                }
        }

        function setWalletApplied(applied: boolean) {
                draft.value.walletApplied = applied;
                draft.value.walletAmount = applied ? WALLET_BALANCE : 0;
        }

        function setWalletAmount(amount: number) {
                const next = Number.isFinite(amount) ? amount : 0;
                draft.value.walletAmount = Math.min(Math.max(0, next), WALLET_BALANCE);
                draft.value.walletApplied = draft.value.walletAmount > 0;
        }

        /* ---------------------------------------------------------------- */
        /* Totals                                                           */
        /* ---------------------------------------------------------------- */
        const baseAfterDiscount = computed(() => Math.max(0, roundMoney(cart.subtotal - discount.value)));

        function shippingFor(method: DeliveryMethodId) {
                if (method === "pickup") return 0;
                if (method === "express") return EXPRESS_SHIPPING_FEE;
                if (appliedPromo.value?.kind === "shipping") return 0;
                return baseAfterDiscount.value >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
        }

        const shipping = computed(() => shippingFor(draft.value.deliveryMethod));

        const tax = computed(() => roundMoney(baseAfterDiscount.value * TAX_RATE));

        const walletCredit = computed(() => {
                if (draft.value.paymentMethod !== "wallet" || !draft.value.walletApplied) return 0;
                const spendable = baseAfterDiscount.value + shipping.value + tax.value;
                return roundMoney(Math.min(draft.value.walletAmount, WALLET_BALANCE, spendable));
        });

        const codFee = computed(() => {
                if (draft.value.paymentMethod === "cod") return COD_FEE;
                if (draft.value.paymentMethod === "wallet") {
                        const spendable = baseAfterDiscount.value + shipping.value + tax.value;
                        return walletCredit.value < spendable ? COD_FEE : 0;
                }
                return 0;
        });

        const total = computed(() =>
                roundMoney(
                        Math.max(0, baseAfterDiscount.value + shipping.value + tax.value + codFee.value - walletCredit.value),
                ),
        );

        const walletRemaining = computed(() =>
                roundMoney(Math.max(0, baseAfterDiscount.value + shipping.value + tax.value + codFee.value - walletCredit.value)),
        );

        const installmentMonthly = computed(() => {
                const plan = installmentPlans.find(p => p.months === draft.value.installmentMonths) ?? installmentPlans[0]!;
                return roundMoney((total.value * (1 + plan.apr / 100)) / plan.months);
        });

        const paymentLabel = computed(() => {
                switch (draft.value.paymentMethod) {
                        case "cod":
                                return "Cash on delivery";
                        case "installments":
                                return `${draft.value.installmentMonths}-month installments`;
                        case "wallet":
                                return walletRemaining.value > 0 ? "MeNow Wallet + cash on delivery" : "MeNow Wallet";
                        default:
                                return "Credit / debit card";
                }
        });

        /* ---------------------------------------------------------------- */
        /* Order lifecycle                                                  */
        /* ---------------------------------------------------------------- */
        const showConfirmation = computed(() => !!lastOrder.value && cart.count === 0);

        function setStep(next: CheckoutStep) {
                step.value = next;
        }

        function beginNewCheckout() {
                step.value = "shipping";
                draft.value.promoCode = null;
                draft.value.walletApplied = false;
                draft.value.walletAmount = 0;
                draft.value.phoneVerified = false;
                lastOrder.value = null;
        }

        async function placeOrder(paymentDetail?: string): Promise<PlacedOrder | null> {
                if (submitting.value || cart.detailed.length === 0) return null;
                submitting.value = true;
                try {
                        // Simulated payment-authorization round trip.
                        await new Promise(resolve => setTimeout(resolve, 1200));

                        const order: PlacedOrder = {
                                id: `MEN-${Math.floor(10000 + Math.random() * 89999)}`,
                                placedAt: new Date().toISOString(),
                                items: cart.detailed.map(item => ({
                                        productId: item.productId,
                                        name: item.product.name,
                                        size: item.size,
                                        qty: item.qty,
                                        price: item.product.price,
                                        colorway: item.colorway,
                                        tint: item.product.tint,
                                        image: item.product.image,
                                })),
                                subtotal: cart.subtotal,
                                shipping: shipping.value,
                                codFee: codFee.value,
                                discount: discount.value,
                                tax: tax.value,
                                walletCredit: walletCredit.value,
                                total: total.value,
                                paymentMethod: draft.value.paymentMethod,
                                paymentLabel: paymentDetail
                                        ? `${paymentLabel.value} · ${paymentDetail}`
                                        : paymentLabel.value,
                                deliveryLabel: selectedDelivery.value.label,
                                deliveryEta: deliveryEtaDate.value,
                                promoCode: draft.value.promoCode,
                                address: { ...selectedAddress.value },
                        };

                        syncPlacedOrders();
                        lastOrder.value = order;
                        placedOrders.value = [order, ...placedOrders.value].slice(0, 20);
                        persistPlacedOrders();
                        cart.clear();
                        notifications.push({
                                title: "Order placed",
                                body: `${order.id} · ${order.paymentLabel}. We’ll email tracking updates shortly.`,
                                href: "/orders",
                        });
                        step.value = "shipping";
                        draft.value.promoCode = null;
                        draft.value.walletApplied = false;
                        draft.value.walletAmount = 0;
                        return order;
                } finally {
                        submitting.value = false;
                }
        }

        return {
                draft,
                step,
                setStep,
                submitting,
                lastOrder,
                placedOrders,
                syncPlacedOrders,
                addresses: computed(() => draft.value.addresses),
                selectedAddressId: computed(() => draft.value.selectedAddressId),
                selectedAddress,
                isNewAddress,
                prefillFromUser,
                selectAddress,
                useNewAddress,
                saveNewAddress,
                removeAddress,

                selectedDelivery,
                deliveryOptions,
                deliveryEtaLabel,
                deliveryEtaDate,
                shippingFor,
                setDeliveryMethod,

                paymentOptions,
                installmentPlans,
                setPaymentMethod,
                setWalletApplied,
                setWalletAmount,

                appliedPromo,
                suggestedPromo,
                applyPromo,
                removePromo,

                subtotal: computed(() => cart.subtotal),
                itemCount: computed(() => cart.count),
                discount,
                shipping,
                tax,
                codFee,
                walletCredit,
                walletRemaining,
                installmentMonthly,
                total,
                paymentLabel,

                showConfirmation,
                beginNewCheckout,
                placeOrder,
        };
});
