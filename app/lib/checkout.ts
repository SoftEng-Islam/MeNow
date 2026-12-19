export type CardNetwork = "visa" | "mastercard" | "amex" | "discover" | "unknown";

export const money = (value: number) =>
        new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);

export const roundMoney = (value: number) => Math.round(value * 100) / 100;

export function formatCardNumber(value: string) {
        const digits = value.replace(/\D/g, "").slice(0, 19);
        if (/^3[47]/.test(digits)) {
                const parts = [digits.slice(0, 4), digits.slice(4, 10), digits.slice(10, 15)];
                return parts.filter(Boolean).join(" ");
        }
        return digits.replace(/(\d{4})(?=\d)/g, "$1 ").trim();
}

export function detectCardNetwork(value: string): CardNetwork {
        const digits = value.replace(/\D/g, "");
        if (/^4/.test(digits)) return "visa";
        if (/^5[1-5]/.test(digits) || /^2(?:2[2-9]|[3-6]\d|7[01]|720)/.test(digits)) return "mastercard";
        if (/^3[47]/.test(digits)) return "amex";
        if (/^6(?:011|5)/.test(digits)) return "discover";
        return "unknown";
}

export const cardNetworkLabel: Record<CardNetwork, string> = {
        visa: "Visa",
        mastercard: "Mastercard",
        amex: "American Express",
        discover: "Discover",
        unknown: "Card",
};

export function luhnValid(value: string) {
        const digits = value.replace(/\D/g, "");
        if (digits.length < 12 || digits.length > 19) return false;
        let sum = 0;
        let double = false;
        for (let i = digits.length - 1; i >= 0; i--) {
                let digit = Number(digits[i]);
                if (double) {
                        digit *= 2;
                        if (digit > 9) digit -= 9;
                }
                sum += digit;
                double = !double;
        }
        return sum % 10 === 0;
}

export function formatExpiry(value: string) {
        const digits = value.replace(/\D/g, "").slice(0, 4);
        if (digits.length <= 2) return digits;
        return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}

export function expiryValid(value: string, now = new Date()) {
        const match = /^(\d{2})\s*\/\s*(\d{2})$/.exec(value.trim());
        if (!match) return false;
        const month = Number(match[1]);
        const year = 2000 + Number(match[2]);
        if (month < 1 || month > 12) return false;
        return year > now.getFullYear() || (year === now.getFullYear() && month >= now.getMonth() + 1);
}

export function phoneValid(value: string) {
        const digits = value.replace(/\D/g, "");
        return digits.length >= 8 && digits.length <= 15;
}

export function emailValid(value: string) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
}

export function formatEtaDate(daysFromNow: number, now = new Date()) {
        const date = new Date(now);
        date.setDate(date.getDate() + daysFromNow);
        return date.toLocaleDateString("en-US", {
                weekday: "short",
                month: "short",
                day: "numeric",
        });
}

export function formatEtaRange(fromDays: number, toDays: number) {
        const now = new Date();
        return `${formatEtaDate(fromDays, now)} – ${formatEtaDate(toDays, now)}`;
}
