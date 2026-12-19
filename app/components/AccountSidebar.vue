<script setup lang="ts">
import {
	CoinsIcon,
	CreditCardIcon,
	GiftIcon,
	HeartIcon,
	LandmarkIcon,
	MapPinIcon,
	PackageIcon,
	QrCodeIcon,
	RotateCcwIcon,
	SettingsIcon,
	ShieldCheckIcon,
	LogOutIcon,
	UserIcon,
} from "lucide-vue-next";
import {
	AlertDialog,
	AlertDialogAction,
	AlertDialogCancel,
	AlertDialogContent,
	AlertDialogDescription,
	AlertDialogFooter,
	AlertDialogHeader,
	AlertDialogTitle,
	AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

const route = useRoute();
const auth = useAuthStore();

interface NavItem {
	label: string;
	to: string;
	icon: unknown;
	active: boolean;
}

const isActive = (path: string, tab?: string) =>
	route.path === path && (tab ? route.query.tab === tab : route.query.tab !== "returns");

const shopping: NavItem[] = [
	{ label: "Orders", to: "/orders", icon: PackageIcon, active: isActive("/orders") },
	{ label: "Returns", to: "/orders?tab=returns", icon: RotateCcwIcon, active: isActive("/orders", "returns") },
	{ label: "MeNow Credits", to: "/credits", icon: CoinsIcon, active: route.path === "/credits" },
	{ label: "Wishlist", to: "/wishlist", icon: HeartIcon, active: route.path === "/wishlist" },
];

const account: NavItem[] = [
	{ label: "Profile", to: "/profile", icon: UserIcon, active: route.path === "/profile" },
	{ label: "Addresses", to: "/addresses", icon: MapPinIcon, active: route.path === "/addresses" },
	{ label: "Payments", to: "/settings", icon: CreditCardIcon, active: false },
	{ label: "Warranty Claims", to: "/warranty", icon: ShieldCheckIcon, active: route.path === "/warranty" },
	{ label: "Gift Cards", to: "/gift-cards", icon: GiftIcon, active: route.path === "/gift-cards" },
];

const others: NavItem[] = [
	{ label: "Notifications", to: "/settings", icon: LandmarkIcon, active: false },
	{ label: "Security Settings", to: "/settings", icon: SettingsIcon, active: route.path === "/settings" },
	{ label: "QR Code", to: "/settings", icon: QrCodeIcon, active: false },
];

async function logout() {
	if (auth.isLoggedIn) await auth.signOut();
	else await navigateTo("/auth/signin");
}
</script>

<template>
	<aside class="hidden w-60 shrink-0 lg:block">
		<div class="sticky top-24 space-y-4">
			<!-- 1 · user card -->
			<div class="flex items-center gap-3 rounded-2xl border border-border bg-card p-4">
				<Avatar size="base" class="h-12 w-12">
					<AvatarImage v-if="auth.user?.image" :src="auth.user.image" :alt="auth.displayName" />
					<AvatarFallback class="bg-primary/15 text-sm font-bold text-primary">
						{{ auth.initials }}
					</AvatarFallback>
				</Avatar>
				<div class="min-w-0">
					<p class="truncate text-sm font-bold">{{ auth.isLoggedIn ? auth.displayName : "Guest" }}</p>
					<p class="truncate text-xs text-muted-foreground">
						{{ auth.user?.email ?? "Sign in to sync your account" }}
					</p>
				</div>
			</div>

			<!-- 2 · shopping -->
			<nav class="rounded-2xl border border-border bg-card p-3">
				<p class="px-3 pb-1.5 pt-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
					Shopping
				</p>
				<NuxtLink
					v-for="item in shopping"
					:key="item.label"
					:to="item.to"
					class="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors"
					:class="item.active ? 'bg-primary/12 text-primary' : 'text-muted-foreground hover:bg-accent hover:text-foreground'"
				>
					<component :is="item.icon" class="h-4 w-4 shrink-0" />
					{{ item.label }}
				</NuxtLink>
			</nav>

			<!-- 3 · my account -->
			<nav class="rounded-2xl border border-border bg-card p-3">
				<p class="px-3 pb-1.5 pt-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
					My Account
				</p>
				<NuxtLink
					v-for="item in account"
					:key="item.label"
					:to="item.to"
					class="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors"
					:class="item.active ? 'bg-primary/12 text-primary' : 'text-muted-foreground hover:bg-accent hover:text-foreground'"
				>
					<component :is="item.icon" class="h-4 w-4 shrink-0" />
					{{ item.label }}
				</NuxtLink>
			</nav>

			<!-- 4 · others -->
			<nav class="rounded-2xl border border-border bg-card p-3">
				<p class="px-3 pb-1.5 pt-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
					Others
				</p>
				<NuxtLink
					v-for="item in others"
					:key="item.label"
					:to="item.to"
					class="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors"
					:class="item.active ? 'bg-primary/12 text-primary' : 'text-muted-foreground hover:bg-accent hover:text-foreground'"
				>
					<component :is="item.icon" class="h-4 w-4 shrink-0" />
					{{ item.label }}
				</NuxtLink>
			</nav>

			<!-- 5 · logout -->
			<AlertDialog>
				<AlertDialogTrigger as-child>
					<Button
						variant="outline"
						class="h-11 w-full justify-center gap-2 rounded-xl border-destructive/30 text-destructive hover:bg-destructive/10 hover:text-destructive"
					>
						<LogOutIcon class="h-4 w-4" />
						Log out
					</Button>
				</AlertDialogTrigger>
				<AlertDialogContent>
					<AlertDialogHeader>
						<AlertDialogTitle>Log out of MeNow?</AlertDialogTitle>
						<AlertDialogDescription>
							Your cart and wishlist are saved on this device, but you'll need to sign in
							again to view orders and account details.
						</AlertDialogDescription>
					</AlertDialogHeader>
					<AlertDialogFooter>
						<AlertDialogCancel>Stay signed in</AlertDialogCancel>
						<AlertDialogAction class="bg-destructive text-destructive-foreground hover:bg-destructive/90" @click="logout">
							Log out
						</AlertDialogAction>
					</AlertDialogFooter>
				</AlertDialogContent>
			</AlertDialog>
		</div>
	</aside>
</template>
