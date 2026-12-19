<script setup lang="ts">
import {
	PackageIcon,
	RotateCcwIcon,
	HeartIcon,
	UserIcon,
	SettingsIcon,
	LogOutIcon,
	ChevronRightIcon,
	SunIcon,
	MoonIcon,
	MonitorIcon,
} from "lucide-vue-next";
import { categories } from "~/lib/shoes";

const props = defineProps<{ open: boolean }>();
const emit = defineEmits<{ "update:open": [value: boolean] }>();

const auth = useAuthStore();
const colorMode = useColorMode();

const open = computed({
	get: () => props.open,
	set: v => emit("update:open", v),
});

const links = [
	{ to: "/orders", label: "My Orders", icon: PackageIcon },
	{ to: "/orders?tab=returns", label: "Returns & Exchanges", icon: RotateCcwIcon },
	{ to: "/wishlist", label: "Wishlist", icon: HeartIcon },
];

const themes = [
	{ value: "light", label: "Light", icon: SunIcon },
	{ value: "dark", label: "Dark", icon: MoonIcon },
	{ value: "system", label: "System", icon: MonitorIcon },
];
</script>

<template>
	<USlideover
		v-model:open="open"
		side="left"
		title="Menu"
		:close="true"
	>
		<template #body>
			<div class="overflow-y-auto px-4 py-2">
				<p class="px-2 pb-1 pt-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
					Categories
				</p>
				<NuxtLink
					v-for="c in categories"
					:key="c.slug"
					:to="`/category/${c.slug}`"
					class="flex items-center justify-between rounded-lg px-2 py-2.5 text-sm font-medium hover:bg-accent"
					@click="open = false"
				>
					{{ c.label }}
					<ChevronRightIcon class="h-4 w-4 text-muted-foreground" />
				</NuxtLink>

				<p class="px-2 pb-1 pt-4 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
					Account
				</p>
				<template v-if="auth.isLoggedIn">
					<NuxtLink
						v-for="l in links"
						:key="l.to"
						:to="l.to"
						class="flex items-center gap-3 rounded-lg px-2 py-2.5 text-sm font-medium hover:bg-accent"
						@click="open = false"
					>
						<component :is="l.icon" class="h-4 w-4 text-muted-foreground" />
						{{ l.label }}
					</NuxtLink>
					<NuxtLink
						to="/profile"
						class="flex items-center gap-3 rounded-lg px-2 py-2.5 text-sm font-medium hover:bg-accent"
						@click="open = false"
					>
						<UserIcon class="h-4 w-4 text-muted-foreground" /> Profile
					</NuxtLink>
					<NuxtLink
						to="/settings"
						class="flex items-center gap-3 rounded-lg px-2 py-2.5 text-sm font-medium hover:bg-accent"
						@click="open = false"
					>
						<SettingsIcon class="h-4 w-4 text-muted-foreground" /> Settings
					</NuxtLink>
					<button
						class="flex w-full items-center gap-3 rounded-lg px-2 py-2.5 text-left text-sm font-medium text-destructive hover:bg-accent"
						@click="auth.signOut(); open = false"
					>
						<LogOutIcon class="h-4 w-4" /> Sign out
					</button>
				</template>
				<template v-else>
					<NuxtLink
						v-for="l in links"
						:key="l.to"
						:to="l.to"
						class="flex items-center gap-3 rounded-lg px-2 py-2.5 text-sm font-medium hover:bg-accent"
						@click="open = false"
					>
						<component :is="l.icon" class="h-4 w-4 text-muted-foreground" />
						{{ l.label }}
					</NuxtLink>
					<div class="mt-3 grid grid-cols-2 gap-2 px-2">
						<NuxtLink
							to="/auth/signin"
							class="rounded-full border border-border px-4 py-2 text-center text-sm font-medium hover:bg-accent"
							@click="open = false"
						>
							Log in
						</NuxtLink>
						<NuxtLink
							to="/auth/signup"
							class="rounded-full bg-primary px-4 py-2 text-center text-sm font-medium text-primary-foreground hover:opacity-90"
							@click="open = false"
						>
							Sign up
						</NuxtLink>
					</div>
				</template>
			</div>
		</template>

		<template #footer>
			<div class="border-t border-border px-4 py-3">
				<p class="mb-2 px-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
					Appearance
				</p>
				<div class="grid grid-cols-3 gap-1 rounded-full bg-secondary p-1">
					<button
						v-for="t in themes"
						:key="t.value"
						class="flex items-center justify-center gap-1 rounded-full px-2 py-1.5 text-xs font-medium transition-colors"
						:class="colorMode.preference === t.value ? 'bg-card text-foreground shadow-xs' : 'text-muted-foreground'"
						@click="colorMode.preference = t.value"
					>
						<component :is="t.icon" class="h-3.5 w-3.5" />
						{{ t.label }}
					</button>
				</div>
			</div>
		</template>
	</USlideover>
</template>
