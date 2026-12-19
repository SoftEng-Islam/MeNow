import { defineStore } from "pinia";

export const useWishlistStore = defineStore("wishlist", () => {
	const ids = useLocalStorage<string[]>("menow-wishlist", []);

	const count = computed(() => ids.value.length);

	function has(id: string) {
		return ids.value.includes(id);
	}

	function toggle(id: string) {
		if (has(id)) ids.value = ids.value.filter(i => i !== id);
		else ids.value.push(id);
	}

	return { ids, count, has, toggle };
});
