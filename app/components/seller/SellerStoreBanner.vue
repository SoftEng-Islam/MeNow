<script setup lang="ts">
import {
	BadgeCheckIcon,
	CalendarDaysIcon,
	CheckIcon,
	CopyIcon,
	MapPinIcon,
	MessageCircleIcon,
	SearchIcon,
	Share2Icon,
	UserPlusIcon,
	UsersIcon,
} from "lucide-vue-next";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import {
	compactNumber,
	sellerAvatarClasses,
	sellerCoverClasses,
	type Seller,
} from "~/lib/sellers";

const props = defineProps<{ seller: Seller }>();
const emit = defineEmits<{
	contact: [];
	search: [value: string];
}>();

const catalog = useCatalogStore();
const toast = useToast();
const requestUrl = useRequestURL();
const { copy, copied } = useClipboard({ copiedDuring: 1600, legacy: true });
const { share, isSupported: shareSupported } = useShare();

const search = ref("");
const following = computed(() => catalog.isFollowingSeller(props.seller.slug));
const followerCount = computed(() => catalog.followerCount(props.seller));
const storeUrl = computed(() => `${requestUrl.origin}/e-commerce/seller/${props.seller.slug}`);
const initials = computed(() =>
	props.seller.name
		.split(/\s+/)
		.map(part => part.charAt(0))
		.join("")
		.slice(0, 2)
		.toUpperCase(),
);
const badgeLabel = computed(() => (props.seller.badge === "official" ? "Official Store" : "Verified Seller"));

const emitSearch = useDebounceFn((value: string) => emit("search", value), 300);

watch(search, value => emitSearch(value));

function toggleFollow() {
	const nextFollowing = !following.value;
	catalog.toggleFollowSeller(props.seller.slug);
	toast.add({
		title: nextFollowing ? `Following ${props.seller.name}` : `Unfollowed ${props.seller.name}`,
		description: nextFollowing
			? "New arrivals and store deals will appear in your notifications."
			: "You can follow the store again at any time.",
	});
}

async function copyLink() {
	const success = await copy(storeUrl.value);
	toast.add({
		title: success ? "Store link copied" : "Copy this store link",
		description: storeUrl.value,
	});
}

async function shareStore() {
	const payload = {
		title: `${props.seller.name} on MeNow`,
		text: props.seller.tagline,
		url: storeUrl.value,
	};
	if (shareSupported.value) {
		try {
			await share(payload);
			return;
		} catch {
			// Fall through to copy when the native share sheet is dismissed or unavailable.
		}
	}
	await copyLink();
}
</script>

<template>
	<section class="mx-auto max-w-7xl px-4 pt-6 sm:px-6">
		<div class="overflow-hidden rounded-[2rem] border border-border bg-card shadow-sm">
			<div class="relative h-40 overflow-hidden sm:h-52" :class="cn(sellerCoverClasses[seller.tint])">
				<div class="absolute -left-10 -top-16 h-56 w-56 rounded-full bg-primary/10 blur-2xl" />
				<div class="absolute right-16 top-6 h-32 w-32 rounded-full bg-warning/10 blur-2xl" />
				<div class="absolute -bottom-16 right-1/3 h-48 w-48 rounded-full bg-chart-3/10 blur-2xl" />
				<div class="absolute inset-0 bg-gradient-to-t from-card/35 via-transparent to-transparent" />

				<div class="absolute right-4 top-4 flex flex-wrap gap-2 sm:right-6 sm:top-6">
					<Button variant="secondary" size="sm" class="rounded-full bg-background/80 backdrop-blur" @click="shareStore">
						<Share2Icon class="h-4 w-4" /> Share
					</Button>
					<Button variant="secondary" size="sm" class="rounded-full bg-background/80 backdrop-blur" @click="copyLink">
						<CheckIcon v-if="copied" class="h-4 w-4" />
						<CopyIcon v-else class="h-4 w-4" />
						{{ copied ? "Copied" : "Copy link" }}
					</Button>
				</div>
			</div>

			<div class="relative px-5 pb-5 sm:px-8 sm:pb-7">
				<div class="-mt-12 flex flex-wrap items-end gap-4 sm:-mt-14">
					<div
						class="flex h-24 w-24 shrink-0 items-center justify-center rounded-[1.75rem] border-4 border-card text-3xl font-bold shadow-md sm:h-28 sm:w-28"
						:class="sellerAvatarClasses[seller.tint]"
					>
						{{ initials }}
					</div>

					<div class="min-w-0 flex-1 pt-2">
						<div class="flex flex-wrap items-center gap-2">
							<h1 class="font-heading text-2xl font-bold tracking-tight sm:text-3xl">{{ seller.name }}</h1>
							<Badge variant="secondary" class="gap-1 rounded-full bg-primary/10 px-2.5 py-1 text-primary">
								<BadgeCheckIcon class="h-3.5 w-3.5" />
								{{ badgeLabel }}
							</Badge>
						</div>
						<p class="mt-1 max-w-2xl text-sm text-muted-foreground">{{ seller.tagline }}</p>
						<div class="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
							<span class="inline-flex items-center gap-1.5">
								<MapPinIcon class="h-3.5 w-3.5" /> {{ seller.location }}
							</span>
							<span class="inline-flex items-center gap-1.5">
								<CalendarDaysIcon class="h-3.5 w-3.5" /> Member since {{ seller.memberSince }}
							</span>
							<span class="inline-flex items-center gap-1.5">
								<UsersIcon class="h-3.5 w-3.5" /> {{ compactNumber(followerCount) }} followers
							</span>
						</div>
					</div>

					<div class="flex flex-wrap items-center gap-2 pb-1">
						<Button
							:variant="following ? 'secondary' : 'default'"
							class="rounded-full"
							@click="toggleFollow"
						>
							<CheckIcon v-if="following" class="h-4 w-4" />
							<UserPlusIcon v-else class="h-4 w-4" />
							{{ following ? "Following" : "Follow" }}
						</Button>
						<Button variant="outline" class="rounded-full" @click="emit('contact')">
							<MessageCircleIcon class="h-4 w-4" /> Contact Seller
						</Button>
					</div>
				</div>

				<div class="mt-5 flex flex-col gap-3 border-t border-border pt-4 sm:flex-row sm:items-center sm:justify-between">
					<div class="relative w-full sm:max-w-xl">
						<SearchIcon class="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
						<Input
							v-model="search"
							type="search"
							placeholder="Search inside this store..."
							class="h-10 rounded-full bg-background pl-9"
							aria-label="Search inside this store"
						/>
					</div>
					<p class="text-xs text-muted-foreground">
						Authenticated pairs · 30-day size exchanges · buyer protection on every order.
					</p>
				</div>
			</div>
		</div>
	</section>

	<div class="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 px-4 py-3 backdrop-blur lg:hidden">
		<div class="mx-auto flex max-w-7xl items-center gap-2">
			<div class="min-w-0 flex-1">
				<p class="truncate text-sm font-semibold">{{ seller.name }}</p>
				<p class="text-[11px] text-muted-foreground">
					{{ compactNumber(followerCount) }} followers · {{ compactNumber(seller.ordersFulfilled) }} orders
				</p>
			</div>
			<Button
				size="sm"
				:variant="following ? 'secondary' : 'default'"
				class="rounded-full"
				@click="toggleFollow"
			>
				<CheckIcon v-if="following" class="h-4 w-4" />
				<UserPlusIcon v-else class="h-4 w-4" />
				{{ following ? "Following" : "Follow" }}
			</Button>
			<Button size="sm" variant="outline" class="rounded-full" @click="emit('contact')">
				<MessageCircleIcon class="h-4 w-4" /> Contact
			</Button>
		</div>
	</div>
</template>
