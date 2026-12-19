export function useCartDrawer() {
	return useState("cart-drawer-open", () => ({ open: false }));
}
