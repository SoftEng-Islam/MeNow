<script setup lang="ts">
import { ArrowRightIcon, BadgeCheckIcon, CoinsIcon, MailIcon, PhoneIcon, StarIcon, UserIcon } from "lucide-vue-next";
import { useAuthStore } from "~/stores/auth";
import { useCartStore } from "~/stores/cart";
import { useWishlistStore } from "~/stores/wishlist";
import { creditBalance, loyaltyTier, meNowPoints } from "~/lib/credits";
import { orders } from "~/lib/orders";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";

useSeoMeta({ title: "Profile — MeNow" });

const auth = useAuthStore();
const cart = useCartStore();
const wishlist = useWishlistStore();
const toast = useToast();

const form = reactive({
	name: auth.user?.name ?? "",
	email: auth.user?.email ?? "",
	phone: "+20 100 000 0000",
	city: "Cairo",
	birthday: "1992-04-18",
	gender: "male",
});

const prefs = reactive({
	emailOffers: true,
	smsUpdates: false,
	orderAlerts: true,
	birthdayOffers: true,
});

const stats = [
	{ label: "Orders", value: orders.length, to: "/orders" },
	{ label: "Wishlist", value: wishlist.count, to: "/wishlist" },
	{ label: "Cart items", value: cart.count, to: "/cart" },
	{ label: "MeNow Credits", value: `$${creditBalance.toFixed(2)}`, to: "/credits" },
];

function saveProfile() {
	toast.add({ title: "Profile updated", description: "Your details have been saved.", color: "success" });
}
</script>

<template>
	<div class="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:py-12">
		<h1 class="font-heading text-2xl font-bold sm:text-3xl">Profile</h1>
		<p class="mt-1 text-sm text-muted-foreground">
			Manage your personal information and preferences.
		</p>

		<div class="mt-6 grid gap-8 lg:grid-cols-[224px_1fr]">
			<AccountSidebar />

			<div class="min-w-0 space-y-6">
				<!-- identity card -->
				<Card>
					<CardContent class="flex flex-col items-center gap-4 p-6 sm:flex-row sm:items-start">
						<Avatar class="size-20">
							<AvatarImage :src="auth.user?.image" :alt="auth.displayName" />
							<AvatarFallback class="bg-primary/12 text-xl font-bold text-primary">
								{{ auth.initials }}
							</AvatarFallback>
						</Avatar>
						<div class="min-w-0 flex-1 text-center sm:text-start">
							<div class="flex items-center justify-center gap-2 sm:justify-start">
								<h2 class="font-heading text-xl font-bold">{{ auth.user?.name || "Guest" }}</h2>
								<Badge variant="secondary" class="gap-1">
									<BadgeCheckIcon class="h-3 w-3 text-primary" /> Verified
								</Badge>
							</div>
							<p class="mt-0.5 text-sm text-muted-foreground">{{ auth.user?.email || "Not signed in" }}</p>
							<p class="mt-1 text-xs text-muted-foreground">
								Member since {{ new Date().getFullYear() }} · MeNow Rewards
								<template v-if="form.birthday"> · Born {{ new Date(form.birthday + "T00:00:00").toLocaleDateString(undefined, { month: "long", day: "numeric" }) }}</template>
							</p>
						</div>
						<Button variant="outline" size="sm" class="rounded-full" @click="toast.add({ title: 'Photo upload coming soon' })">
							Change photo
						</Button>
					</CardContent>
				</Card>

				<!-- loyalty points -->
				<NuxtLink
					to="/credits"
					class="group flex flex-col gap-4 rounded-2xl border border-primary/25 bg-primary/8 p-5 transition-colors hover:border-primary/50 sm:flex-row sm:items-center"
				>
					<div class="flex items-center gap-3">
						<span class="flex size-11 items-center justify-center rounded-full bg-primary/15">
							<CoinsIcon class="h-5 w-5 text-primary" />
						</span>
						<div>
							<p class="text-2xl font-bold leading-none">{{ meNowPoints.toLocaleString() }}</p>
							<p class="mt-1 text-xs text-muted-foreground">MeNow Points</p>
						</div>
					</div>
					<div class="min-w-0 flex-1">
						<div class="mb-1.5 flex items-center justify-between text-xs">
							<span class="flex items-center gap-1 font-semibold text-primary">
								<StarIcon class="h-3.5 w-3.5" /> {{ loyaltyTier.name }} tier
							</span>
							<span v-if="loyaltyTier.next" class="text-muted-foreground">
								{{ (loyaltyTier.next - meNowPoints).toLocaleString() }} pts to {{ loyaltyTier.nextName }}
							</span>
							<span v-else class="text-muted-foreground">Top tier reached</span>
						</div>
						<Progress
							:model-value="loyaltyTier.next ? Math.min(100, Math.round(((meNowPoints - loyaltyTier.floor) / (loyaltyTier.next - loyaltyTier.floor)) * 100)) : 100"
							class="h-1.5"
						/>
					</div>
					<span class="flex items-center gap-1 text-xs font-medium text-primary group-hover:underline">
						View credits <ArrowRightIcon class="h-3.5 w-3.5" />
					</span>
				</NuxtLink>

				<!-- stats -->
				<div class="grid grid-cols-2 gap-3 sm:grid-cols-4">
					<NuxtLink
						v-for="s in stats"
						:key="s.label"
						:to="s.to"
						class="rounded-2xl border border-border bg-card p-4 transition-colors hover:border-primary/40"
					>
						<p class="text-2xl font-bold">{{ s.value }}</p>
						<p class="mt-0.5 text-xs text-muted-foreground">{{ s.label }}</p>
					</NuxtLink>
				</div>

				<div class="grid gap-6 lg:grid-cols-2">
					<!-- personal info -->
					<Card>
						<CardHeader>
							<CardTitle class="flex items-center gap-2 text-base">
								<UserIcon class="h-4 w-4 text-primary" /> Personal Information
							</CardTitle>
							<CardDescription>Your account details and contact info.</CardDescription>
						</CardHeader>
						<CardContent>
							<form class="space-y-4" @submit.prevent="saveProfile">
								<div class="space-y-1.5">
									<Label for="pf-name">Full name</Label>
									<Input id="pf-name" v-model="form.name" placeholder="Your name" />
								</div>
								<div class="space-y-1.5">
									<Label for="pf-email">Email address</Label>
									<div class="relative">
										<MailIcon class="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
										<Input id="pf-email" v-model="form.email" type="email" class="pl-9" />
									</div>
								</div>
								<div class="grid gap-4 sm:grid-cols-2">
									<div class="space-y-1.5">
										<Label for="pf-phone">Phone number</Label>
										<div class="relative">
											<PhoneIcon class="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
											<Input id="pf-phone" v-model="form.phone" class="pl-9" />
										</div>
									</div>
									<div class="space-y-1.5">
										<Label for="pf-city">City</Label>
										<Input id="pf-city" v-model="form.city" />
									</div>
									<div class="space-y-1.5">
										<Label for="pf-bday">Birthday</Label>
										<Input id="pf-bday" v-model="form.birthday" type="date" />
									</div>
									<div class="space-y-1.5">
										<Label for="pf-gender">Gender</Label>
										<Select v-model="form.gender">
											<SelectTrigger id="pf-gender" class="w-full">
												<SelectValue placeholder="Select gender" />
											</SelectTrigger>
											<SelectContent>
												<SelectItem value="male">Male</SelectItem>
												<SelectItem value="female">Female</SelectItem>
												<SelectItem value="other">Other</SelectItem>
												<SelectItem value="undisclosed">Prefer not to say</SelectItem>
											</SelectContent>
										</Select>
									</div>
								</div>
								<Separator />
								<Button type="submit" class="rounded-full">Save changes</Button>
							</form>
						</CardContent>
					</Card>

					<!-- preferences -->
					<Card>
						<CardHeader>
							<CardTitle class="text-base">Notification Preferences</CardTitle>
							<CardDescription>Choose what we send you.</CardDescription>
						</CardHeader>
						<CardContent class="space-y-4">
							<div
v-for="p in ([
								{ key: 'emailOffers', label: 'Email offers & deals', desc: 'Promotions, price drops and new arrivals.' },
								{ key: 'smsUpdates', label: 'SMS order updates', desc: 'Delivery alerts on your phone number.' },
								{ key: 'orderAlerts', label: 'Order alerts', desc: 'Shipping and delivery notifications.' },
								{ key: 'birthdayOffers', label: 'Get offers on your special day!', desc: 'Birthday discounts and a surprise gift, every year.' },
							] as const)" :key="p.key" class="flex items-center justify-between gap-4">
								<div>
									<p class="text-sm font-medium">{{ p.label }}</p>
									<p class="text-xs text-muted-foreground">{{ p.desc }}</p>
								</div>
								<Switch v-model="prefs[p.key]" />
							</div>
							<Separator />
							<Button variant="outline" size="sm" class="rounded-full" @click="toast.add({ title: 'Preferences saved' })">
								Save preferences
							</Button>
						</CardContent>
					</Card>
				</div>
			</div>
		</div>
	</div>
</template>
