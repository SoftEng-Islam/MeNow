<script setup lang="ts">
import logo from "~/assets/images/menow-logo.svg";
import { categories } from "~/lib/shoes";
import {
	AppleIcon,
	BanknoteIcon,
	FacebookIcon,
	HeadsetIcon,
	InstagramIcon,
	LinkedinIcon,
	MailIcon,
	PhoneIcon,
	PlayIcon,
	SmartphoneIcon,
	TwitterIcon,
} from "lucide-vue-next";

const year = new Date().getFullYear();

const supportChannels = [
	{ label: "Help center", icon: HeadsetIcon, to: "/orders" },
	{ label: "Email Support", icon: MailIcon, to: "mailto:support@menow.com" },
	{ label: "+20 100 000 0000", icon: PhoneIcon, to: "tel:+201000000000" },
];

const shopLinks = categories.map(c => ({ label: c.label, to: `/category/${c.slug}` }));

const appStores = [
	{ label: "App Store", icon: AppleIcon },
	{ label: "Google Play", icon: PlayIcon },
	{ label: "AppGallery", icon: SmartphoneIcon },
];

const socials = [
	{ label: "Facebook", icon: FacebookIcon },
	{ label: "X (Twitter)", icon: TwitterIcon },
	{ label: "Instagram", icon: InstagramIcon },
	{ label: "LinkedIn", icon: LinkedinIcon },
];

const payments = ["visa", "mastercard", "amex", "cod"];

const legalLinks = [
	{ label: "Careers", to: "/" },
	{ label: "Warranty Policy", to: "/" },
	{ label: "Sell with Us", to: "/" },
	{ label: "Terms of Use", to: "/terms" },
	{ label: "Terms of Sale", to: "/terms" },
	{ label: "Privacy Policy", to: "/privacy" },
];
</script>

<template>
	<footer class="border-t border-border bg-secondary/50">
		<div class="mx-auto max-w-7xl px-4 py-12 sm:px-6">
			<!-- top: support channels -->
			<section class="rounded-2xl border border-border bg-card p-6 sm:p-8">
				<div class="flex flex-col items-start gap-6 lg:flex-row lg:items-center lg:justify-between">
					<div>
						<h3 class="font-heading text-lg font-bold">We're Always Here to Help</h3>
						<p class="mt-1 text-sm text-muted-foreground">
							Reach out to us through any of these support channels:
						</p>
					</div>
					<div class="flex flex-wrap gap-3">
						<NuxtLink
							v-for="ch in supportChannels"
							:key="ch.label"
							:to="ch.to"
							class="flex items-center gap-2.5 rounded-full border border-border bg-background px-4 py-2.5 text-sm font-medium transition-colors hover:border-primary/50 hover:text-primary"
						>
							<component :is="ch.icon" class="h-4 w-4 text-primary" />
							{{ ch.label }}
						</NuxtLink>
					</div>
				</div>
			</section>

			<!-- middle: links -->
			<section class="mt-12 grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
				<!-- brand + categories -->
				<div class="space-y-5">
					<NuxtLink to="/">
						<img :src="logo" alt="MeNow" class="h-10 w-auto" />
					</NuxtLink>
					<p class="max-w-xs text-sm text-muted-foreground">
						Footwear engineered for every mile — authenticated, sized right,
						and backed by free exchanges.
					</p>
					<div>
						<p class="mb-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
							Categories
						</p>
						<ul class="grid grid-cols-2 gap-x-4 gap-y-2">
							<li v-for="l in shopLinks" :key="l.label">
								<NuxtLink :to="l.to" class="text-sm text-foreground/80 hover:text-primary">
									{{ l.label }}
								</NuxtLink>
							</li>
						</ul>
					</div>
				</div>

				<!-- shop on the go -->
				<div>
					<p class="mb-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
						Shop on the Go
					</p>
					<ul class="space-y-2">
						<li v-for="app in appStores" :key="app.label">
							<a
								href="#"
								class="flex items-center gap-2.5 text-sm text-foreground/80 transition-colors hover:text-primary"
							>
								<component :is="app.icon" class="h-4 w-4" />
								{{ app.label }}
							</a>
						</li>
					</ul>
				</div>

				<!-- connect with us -->
				<div>
					<p class="mb-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
						Connect with Us
					</p>
					<ul class="space-y-2">
						<li v-for="s in socials" :key="s.label">
							<a
								href="#"
								class="flex items-center gap-2.5 text-sm text-foreground/80 transition-colors hover:text-primary"
							>
								<component :is="s.icon" class="h-4 w-4" />
								{{ s.label }}
							</a>
						</li>
					</ul>
				</div>

				<!-- help links -->
				<div>
					<p class="mb-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
						Customer Service
					</p>
					<ul class="space-y-2">
						<li>
							<NuxtLink to="/orders" class="text-sm text-foreground/80 hover:text-primary">My Orders</NuxtLink>
						</li>
						<li>
							<NuxtLink to="/orders?tab=returns" class="text-sm text-foreground/80 hover:text-primary">Returns &amp; Cancellations</NuxtLink>
						</li>
						<li>
							<NuxtLink to="/wishlist" class="text-sm text-foreground/80 hover:text-primary">My Wishlist</NuxtLink>
						</li>
						<li>
							<NuxtLink to="/#size-guide" class="text-sm text-foreground/80 hover:text-primary">Size &amp; Fit Guide</NuxtLink>
						</li>
					</ul>
				</div>
			</section>

			<!-- bottom bar -->
			<div class="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 sm:flex-row">
				<p class="text-xs text-muted-foreground">
					© {{ year }} MeNow. All rights reserved.
				</p>
				<div class="flex items-center gap-2">
					<span
						v-for="p in payments"
						:key="p"
						class="flex h-7 items-center justify-center rounded-md border border-border bg-card px-2"
						:title="p === 'cod' ? 'Cash on Delivery' : p"
					>
						<!-- Visa -->
						<svg v-if="p === 'visa'" viewBox="0 0 60 20" class="h-4 w-auto" aria-label="Visa">
							<text x="0" y="15" font-family="Arial, Helvetica, sans-serif" font-style="italic" font-weight="bold" font-size="16" fill="#1A1F71">VISA</text>
						</svg>
						<!-- Mastercard -->
						<svg v-else-if="p === 'mastercard'" viewBox="0 0 38 24" class="h-4 w-auto" aria-label="Mastercard">
							<circle cx="15" cy="12" r="9" fill="#EB001B" />
							<circle cx="23" cy="12" r="9" fill="#F79E1B" fill-opacity="0.85" />
							<path d="M19 4.2a9 9 0 0 1 0 15.6 9 9 0 0 1 0-15.6z" fill="#FF5F00" />
						</svg>
						<!-- Amex -->
						<svg v-else-if="p === 'amex'" viewBox="0 0 44 26" class="h-4 w-auto" aria-label="American Express">
							<rect width="44" height="26" rx="3" fill="#2E77BC" />
							<text x="22" y="17" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="9" font-weight="bold" fill="#FFFFFF">AMEX</text>
						</svg>
						<!-- Cash on delivery -->
						<span v-else class="flex items-center gap-1 text-[10px] font-bold tracking-wide text-muted-foreground">
							<BanknoteIcon class="h-3.5 w-3.5" /> COD
						</span>
					</span>
				</div>
				<nav class="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
					<NuxtLink
						v-for="l in legalLinks"
						:key="l.label"
						:to="l.to"
						class="text-xs text-muted-foreground transition-colors hover:text-primary"
					>
						{{ l.label }}
					</NuxtLink>
				</nav>
			</div>
		</div>
	</footer>
</template>
