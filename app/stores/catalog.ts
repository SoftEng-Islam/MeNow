import { defineStore } from "pinia";
import { shoes, type Shoe, type ShoeGender, type ShoeTag } from "~/lib/shoes";

export type CatalogTab = "all" | "new" | "bestseller" | "sale";

export const useCatalogStore = defineStore("catalog", () => {
	const hydrated = ref(false);
	const tab = ref<CatalogTab>("all");
	const gender = ref<ShoeGender | "all">("all");
	const color = ref<string>("all");

	const products = computed<Shoe[]>(() => shoes);

	const tabFiltered = computed(() => {
		switch (tab.value) {
			case "new":
				return products.value.filter(p => p.tags.includes("new" as ShoeTag));
			case "bestseller":
				return products.value.filter(p => p.tags.includes("bestseller"));
			case "sale":
				return products.value.filter(p => p.tags.includes("sale"));
			default:
				return products.value;
		}
	});

	const filteredProducts = computed(() =>
		tabFiltered.value.filter((p) => {
			if (gender.value !== "all" && p.gender !== gender.value && p.gender !== "unisex") return false;
			if (color.value !== "all" && p.tint !== color.value) return false;
			return true;
		}),
	);

	function setTab(next: CatalogTab) {
		tab.value = next;
	}

	function setGender(next: ShoeGender | "all") {
		gender.value = next;
	}

	function setColor(next: string) {
		color.value = next;
	}

	const recentlyViewed = useLocalStorage<string[]>("menow-recently-viewed", []);

	function recordView(id: string) {
		recentlyViewed.value = [id, ...recentlyViewed.value.filter(v => v !== id)].slice(0, 8);
	}

	function hydrate() {
		hydrated.value = true;
	}

	return {
		hydrated,
		tab,
		gender,
		color,
		products,
		filteredProducts,
		recentlyViewed,
		setTab,
		setGender,
		setColor,
		recordView,
		hydrate,
	};
});
