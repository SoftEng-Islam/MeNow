import { defineStore, skipHydrate } from "pinia";
import { productAddOns, shoeById, type Shoe } from "~/lib/shoes";

export interface CartItem {
	productId: string;
	size: number;
	qty: number;
	colorway?: string;
}

export interface CartLineItem extends CartItem {
	kind: "shoe" | "addon";
	product: Shoe;
}

export const useCartStore = defineStore("cart", () => {
	const items = skipHydrate(useLocalStorage<CartItem[]>("menow-cart", []));

	const count = computed(() => items.value.reduce((sum, i) => sum + i.qty, 0));

	const detailed = computed<CartLineItem[]>(() =>
		items.value
			.map((item): CartLineItem | null => {
				const shoe = shoeById(item.productId);
				if (shoe) return { ...item, product: shoe, kind: "shoe" as const };
				const addon = productAddOns.find(a => a.id === item.productId);
				if (addon) {
					const pseudo: Shoe = {
						id: addon.id,
						name: addon.name,
						brand: "MeNow Essentials",
						category: "care",
						price: addon.price,
						tags: [],
						gender: "unisex",
						material: addon.detail,
						fit: "One size",
						rating: 0,
						reviewCount: 0,
						tint: "accent",
						accent: "text-accent-foreground",
						sizes: [0],
						images: [],
					};
					return { ...item, product: pseudo, kind: "addon" as const };
				}
				return null;
			})
			.filter((i): i is CartLineItem => i !== null),
	);

	const subtotal = computed(() =>
		detailed.value.reduce((sum, i) => sum + i.product!.price * i.qty, 0),
	);

	function addItem(productId: string, size: number, qty = 1, colorway?: string) {
		const existing = items.value.find(
			i => i.productId === productId && i.size === size && i.colorway === colorway,
		);
		if (existing) existing.qty += qty;
		else items.value.push({ productId, size, qty, colorway });
	}

	function removeItem(productId: string, size: number) {
		items.value = items.value.filter(i => !(i.productId === productId && i.size === size));
	}

	function updateQty(productId: string, size: number, qty: number) {
		if (qty <= 0) return removeItem(productId, size);
		const item = items.value.find(i => i.productId === productId && i.size === size);
		if (item) item.qty = qty;
	}

	function clear() {
		items.value = [];
	}

	return { items, count, detailed, subtotal, addItem, removeItem, updateQty, clear };
});
