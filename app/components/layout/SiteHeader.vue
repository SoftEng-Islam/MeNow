<script setup lang="ts">
import {
	PackageIcon,
	ShoppingCartIcon,
	HeartIcon,
	UserIcon,
	LogOutIcon,
	SettingsIcon,
	RotateCcwIcon,
	ChevronDownIcon,
	SunIcon,
	MoonIcon,
	MonitorIcon,
	MenuIcon,
	PaletteIcon,
	CheckIcon,
	CoinsIcon,
	GlobeIcon,
} from "lucide-vue-next";
import logo from "~/assets/images/menow-logo.svg";
import { categories } from "~/lib/shoes";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuRadioGroup,
	DropdownMenuRadioItem,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const colorMode = useColorMode();
const auth = useAuthStore();
const cart = useCartStore();
const wishlist = useWishlistStore();

const mobileOpen = ref(false);
const categoryOpen = ref(false);

const themeOptions = [
	{ value: "light", label: "Light", icon: SunIcon },
	{ value: "dark", label: "Dark", icon: MoonIcon },
	{ value: "system", label: "System", icon: MonitorIcon },
];

const currentThemeIcon = computed(() => {
	const t = colorMode.preference === "system" ? colorMode.value : colorMode.preference;
	return t === "dark" ? MoonIcon : SunIcon;
});

function goCategory(slug: string) {
	categoryOpen.value = false;
	mobileOpen.value = false;
	navigateTo(`/category/${slug}`);
}

// Accent color theme picker
const accent = useAccentColor();
const accentOpen = ref(false);
const accentBtn = ref<HTMLElement | null>(null);

onClickOutside(accentBtn, () => {
	accentOpen.value = false;
});

function selectAccent(id: string) {
	accent.set(id);
	accentOpen.value = false;
}

// Language switcher (en / ar via @nuxtjs/i18n)
const { locale } = useI18n();
const switchLocalePath = useSwitchLocalePath();
const langOpen = ref(false);
const langBtn = ref<HTMLElement | null>(null);

onClickOutside(langBtn, () => {
	langOpen.value = false;
});

const languages = [
	{ code: "en", label: "English" },
	{ code: "ar", label: "العربية" },
] as const;

function selectLang(code: "en" | "ar") {
	langOpen.value = false;
	navigateTo(switchLocalePath(code));
}
</script>

<template>
	<header
		class="sticky top-0 z-40 w-full border-b border-border bg-background/85 backdrop-blur-md"
	>
		<div
			class="mx-auto flex h-16 max-w-7xl items-center gap-2 px-4 sm:gap-3 sm:px-6"
		>
			<!-- Mobile drawer trigger -->
			<Button
				variant="ghost"
				size="icon"
				class="lg:hidden"
				aria-label="Open menu"
				@click="mobileOpen = true"
			>
				<MenuIcon class="h-5 w-5" />
			</Button>

			<!-- Logo -->
			<NuxtLink to="/" class="flex shrink-0 items-center">
				<img :src="logo" alt="MeNow" class="h-9 w-auto" />
			</NuxtLink>

			<!-- Category trigger (desktop) -->
			<DropdownMenu v-model:open="categoryOpen">
				<DropdownMenuTrigger as-child>
					<Button
						variant="outline"
						class="hidden gap-2 rounded-full lg:inline-flex"
					>
						<MenuIcon class="h-4 w-4" />
						Categories
						<ChevronDownIcon class="h-3.5 w-3.5 text-muted-foreground" />
					</Button>
				</DropdownMenuTrigger>
				<DropdownMenuContent align="start" class="w-56">
					<DropdownMenuLabel>Shop by category</DropdownMenuLabel>
					<DropdownMenuSeparator />
					<DropdownMenuItem
						v-for="c in categories"
						:key="c.slug"
						class="cursor-pointer gap-2"
						@click="goCategory(c.slug)"
					>
						{{ c.label }}
					</DropdownMenuItem>
				</DropdownMenuContent>
			</DropdownMenu>

			<!-- Search -->
			<HeaderSearch class="hidden min-w-0 flex-1 md:block md:max-w-xl" />

			<!-- Utility cluster -->
			<div class="ml-auto flex items-center gap-0.5 sm:gap-1">
				<!-- Orders (desktop) -->
				<Button
					variant="ghost"
					size="sm"
					class="hidden gap-1.5 rounded-full lg:inline-flex"
					as-child
				>
					<NuxtLink to="/orders">
						<PackageIcon class="h-4 w-4" />
						Orders
					</NuxtLink>
				</Button>

				<!-- Accent color theme picker -->
				<div ref="accentBtn" class="relative">
					<Button
						variant="ghost"
						size="icon"
						class="rounded-full"
						aria-label="Color theme"
						title="Color theme"
						:aria-expanded="accentOpen"
						@click="accentOpen = !accentOpen"
					>
						<PaletteIcon class="h-5 w-5" />
					</Button>
					<div
						v-if="accentOpen"
						class="absolute end-0 top-full z-50 mt-2 w-44 rounded-xl border border-border bg-popover p-1.5 shadow-lg"
					>
						<button
							v-for="opt in accent.themes"
							:key="opt.id"
							type="button"
							class="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm text-popover-foreground transition-colors hover:bg-accent"
							@click="selectAccent(opt.id)"
						>
							<span
								class="size-4 shrink-0 rounded-full ring-1 ring-border"
								:style="{ backgroundColor: opt.color }"
								aria-hidden="true"
							/>
							<span class="flex-1 text-start">{{ opt.label }}</span>
							<CheckIcon
								v-if="accent.id === opt.id"
								class="size-4 text-primary"
							/>
						</button>
					</div>
				</div>

				<!-- Language switcher -->
				<div ref="langBtn" class="relative">
					<Button
						variant="ghost"
						size="icon"
						class="rounded-full"
						aria-label="Change language"
						title="Language"
						:aria-expanded="langOpen"
						@click="langOpen = !langOpen"
					>
						<GlobeIcon class="h-5 w-5" />
					</Button>
					<div
						v-if="langOpen"
						class="absolute end-0 top-full z-50 mt-2 w-40 rounded-xl border border-border bg-popover p-1.5 shadow-lg"
					>
						<button
							v-for="lang in languages"
							:key="lang.code"
							:type="button"
							class="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm text-popover-foreground transition-colors hover:bg-accent"
							:dir="lang.code === 'ar' ? 'rtl' : 'ltr'"
							@click="selectLang(lang.code)"
						>
							<span class="flex-1 text-start">{{ lang.label }}</span>
							<CheckIcon
								v-if="locale === lang.code"
								class="size-4 text-primary"
							/>
						</button>
					</div>
				</div>

				<!-- Theme (light/dark/system) -->
				<DropdownMenu>
					<DropdownMenuTrigger as-child>
						<Button
							variant="ghost"
							size="icon"
							class="rounded-full"
							aria-label="Toggle theme"
						>
							<component :is="currentThemeIcon" class="h-5 w-5" />
						</Button>
					</DropdownMenuTrigger>
					<DropdownMenuContent align="end" class="w-40">
						<DropdownMenuRadioGroup v-model="colorMode.preference">
							<DropdownMenuRadioItem
								v-for="opt in themeOptions"
								:key="opt.value"
								:value="opt.value"
								class="cursor-pointer gap-2"
							>
								<component :is="opt.icon" class="h-4 w-4" />
								{{ opt.label }}
							</DropdownMenuRadioItem>
						</DropdownMenuRadioGroup>
					</DropdownMenuContent>
				</DropdownMenu>

				<!-- Notifications -->
				<HeaderNotifications />

				<!-- Wishlist -->
				<Button
					variant="ghost"
					size="icon"
					class="relative rounded-full"
					aria-label="Wishlist"
					as-child
				>
					<NuxtLink to="/wishlist">
						<HeartIcon class="h-5 w-5" />
						<Badge
							v-if="wishlist.count > 0"
							class="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[10px]"
						>
							{{ wishlist.count }}
						</Badge>
					</NuxtLink>
				</Button>

				<!-- Cart -->
				<Button
					variant="ghost"
					size="icon"
					class="relative rounded-full"
					aria-label="Cart"
					as-child
				>
					<NuxtLink to="/cart">
						<ShoppingCartIcon class="h-5 w-5" />
						<Badge
							v-if="cart.count > 0"
							class="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[10px]"
						>
							{{ cart.count }}
						</Badge>
					</NuxtLink>
				</Button>

				<!-- Account / auth -->
				<template v-if="auth.isLoggedIn">
					<DropdownMenu>
						<DropdownMenuTrigger as-child>
							<Button
								variant="ghost"
								class="gap-2 rounded-full pl-1 pr-2"
								aria-label="Account menu"
							>
								<Avatar class="h-7 w-7">
									<AvatarFallback class="bg-primary/15 text-xs text-primary">
										{{ auth.initials }}
									</AvatarFallback>
								</Avatar>
								<span class="hidden max-w-24 truncate text-sm font-medium sm:inline">
									{{ auth.displayName }}
								</span>
								<ChevronDownIcon class="hidden h-3.5 w-3.5 text-muted-foreground sm:block" />
							</Button>
						</DropdownMenuTrigger>
						<DropdownMenuContent align="end" class="w-52">
							<DropdownMenuLabel>
								<p class="font-medium">{{ auth.user?.name || auth.displayName }}</p>
								<p class="text-xs font-normal text-muted-foreground">
									{{ auth.user?.email }}
								</p>
							</DropdownMenuLabel>
							<DropdownMenuSeparator />
							<DropdownMenuItem as-child class="cursor-pointer gap-2">
								<NuxtLink to="/profile">
									<UserIcon class="h-4 w-4" /> Profile
								</NuxtLink>
							</DropdownMenuItem>
							<DropdownMenuItem as-child class="cursor-pointer gap-2">
								<NuxtLink to="/orders">
									<PackageIcon class="h-4 w-4" /> Orders
								</NuxtLink>
							</DropdownMenuItem>
							<DropdownMenuItem as-child class="cursor-pointer gap-2">
								<NuxtLink to="/orders?tab=returns">
									<RotateCcwIcon class="h-4 w-4" /> Returns
								</NuxtLink>
							</DropdownMenuItem>
							<DropdownMenuItem as-child class="cursor-pointer gap-2">
								<NuxtLink to="/wishlist">
									<HeartIcon class="h-4 w-4" /> Wishlist
								</NuxtLink>
							</DropdownMenuItem>
							<DropdownMenuItem as-child class="cursor-pointer gap-2">
								<NuxtLink to="/credits">
									<CoinsIcon class="h-4 w-4" /> MeNow Credits
								</NuxtLink>
							</DropdownMenuItem>
							<DropdownMenuItem as-child class="cursor-pointer gap-2">
								<NuxtLink to="/settings">
									<SettingsIcon class="h-4 w-4" /> Settings
								</NuxtLink>
							</DropdownMenuItem>
							<DropdownMenuSeparator />
							<DropdownMenuItem
								class="cursor-pointer gap-2 text-destructive focus:text-destructive"
								@click="auth.signOut()"
							>
								<LogOutIcon class="h-4 w-4" /> Sign out
							</DropdownMenuItem>
						</DropdownMenuContent>
					</DropdownMenu>
				</template>
				<template v-else>
					<Button
						variant="ghost"
						size="sm"
						class="hidden rounded-full sm:inline-flex"
						as-child
					>
						<NuxtLink to="/auth/signin">Log in</NuxtLink>
					</Button>
					<Button size="sm" class="hidden rounded-full sm:inline-flex" as-child>
						<NuxtLink to="/auth/signup">Sign up</NuxtLink>
					</Button>
				</template>
			</div>
		</div>

		<!-- Mobile search row -->
		<div class="border-t border-border px-4 py-2 md:hidden">
			<HeaderSearch />
		</div>
	</header>

	<!-- Drawers -->
	<MobileNavDrawer v-model:open="mobileOpen" />
</template>
