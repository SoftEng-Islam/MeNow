import { defineStore, skipHydrate } from "pinia";
import { notifications as seed } from "~/lib/shoes";

export interface AppNotification {
	id: string;
	title: string;
	body: string;
	time: string;
	read: boolean;
	href: string;
}

export const useNotificationsStore = defineStore("notifications", () => {
	const items = skipHydrate(
		useLocalStorage<AppNotification[]>("menow-notifications", seed as AppNotification[]),
	);

	const unreadCount = computed(() => items.value.filter(n => !n.read).length);

	function markAllRead() {
		items.value.forEach(n => (n.read = true));
	}

	function markRead(id: string) {
		const n = items.value.find(i => i.id === id);
		if (n) n.read = true;
	}

	function push(item: Omit<AppNotification, "id" | "read" | "time">) {
		items.value.unshift({
			...item,
			id: `n-${Date.now()}`,
			time: "Just now",
			read: false,
		});
	}

	return { items, unreadCount, markAllRead, markRead, push };
});
