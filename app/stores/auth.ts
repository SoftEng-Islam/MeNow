import { defineStore } from "pinia";

export const useAuthStore = defineStore("auth", () => {
	const session = useUserSession();

	const isLoggedIn = computed(() => !!session.value?.user);

	const user = computed(() => session.value?.user as
		| { name?: string; email?: string; image?: string }
		| undefined);

	const displayName = computed(() => {
		const u = user.value;
		if (!u) return "";
		return u.name?.split(" ")[0] || u.email?.split("@")[0] || "Account";
	});

	const initials = computed(() => {
		const u = user.value;
		if (!u) return "?";
		const src = u.name || u.email || "?";
		return src.slice(0, 2).toUpperCase();
	});

	async function signOut() {
		await useSignOut();
		await navigateTo("/auth/signin");
	}

	return { session, isLoggedIn, user, displayName, initials, signOut };
});
