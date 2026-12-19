<script setup lang="ts">
import type { SellerTab } from "~/lib/sellers";

const route = useRoute();
const slug = computed(() => String(route.params.slug ?? ""));
const catalog = useCatalogStore();

const { data: seller, pending } = await useAsyncData(
	`seller-store-${slug.value}`,
	() => Promise.resolve(catalog.sellerBySlug(slug.value)),
);

if (!seller.value) setResponseStatus(404);

const products = computed(() => catalog.sellerProducts(slug.value));

const activeTab = ref<SellerTab>("home");
const storeSearch = ref("");
const contactOpen = ref(false);
const contentRef = ref<HTMLElement | null>(null);
const catalogRef = ref<HTMLElement | null>(null);

const tabs = computed(() => [
	{ value: "home" as const, label: "Home" },
	{ value: "products" as const, label: "All Products", count: products.value.length },
	{
		value: "deals" as const,
		label: "Deals & Bundles",
		count: products.value.filter(product => product.discount || product.compareAt).length,
	},
	{ value: "reviews" as const, label: "Reviews", count: seller.value?.reviewCount },
	{ value: "about" as const, label: "About & Policies" },
]);

function scrollToContent() {
	nextTick(() => {
		contentRef.value?.scrollIntoView({ behavior: "smooth", block: "start" });
	});
}

function setTab(tab: SellerTab) {
	activeTab.value = tab;
	scrollToContent();
}

function handleSearch(value: string) {
	storeSearch.value = value;
	activeTab.value = "products";
	nextTick(() => {
		catalogRef.value?.scrollIntoView({ behavior: "smooth", block: "start" });
	});
}

function clearSearch() {
	storeSearch.value = "";
}

useSeoMeta({
	title: () => (seller.value ? `${seller.value.name} — Seller Storefront` : "Seller not found"),
	description: () => (seller.value
		? `Shop ${seller.value.name} on MeNow. ${seller.value.tagline} ${seller.value.positiveFeedback}% positive feedback from ${seller.value.reviewCount.toLocaleString()} buyer ratings.`
		: undefined),
	ogTitle: () => (seller.value ? `${seller.value.name} — MeNow Seller Storefront` : undefined),
	ogDescription: () => (seller.value
		? `${seller.value.tagline} Verified seller in ${seller.value.location}, on MeNow since ${seller.value.memberSince}.`
		: undefined),
	ogType: "website",
	twitterCard: "summary_large_image",
	robots: () => (seller.value ? "index, follow" : "noindex, nofollow"),
});
</script>

<template>
	<div class="pb-28 lg:pb-16">
		<SellerStoreSkeleton v-if="pending" />

		<template v-else-if="seller">
			<SellerStoreBanner
				:seller="seller"
				@contact="contactOpen = true"
				@search="handleSearch"
			/>
			<SellerMetricsStrip :seller="seller" />
			<SellerNavigationTabs v-model="activeTab" :tabs="tabs" />

			<div ref="contentRef" class="scroll-mt-32">
				<template v-if="activeTab === 'home'">
					<SellerFeaturedCollections
						:seller="seller"
						:products="products"
						@view-all="setTab"
					/>
				</template>

				<div v-else-if="activeTab === 'products' || activeTab === 'deals'" ref="catalogRef">
					<SellerProductCatalog
						:products="products"
						:search="storeSearch"
						:initial-discounted="activeTab === 'deals'"
						@clear-search="clearSearch"
					/>
				</div>

				<SellerReviewsSection
					v-else-if="activeTab === 'reviews'"
					:seller="seller"
					:products="products"
				/>

				<SellerPoliciesAndAbout
					v-else-if="activeTab === 'about'"
					:seller="seller"
				/>
			</div>

			<ContactSellerModal v-model:open="contactOpen" :seller="seller" />
		</template>

		<SellerStoreNotFound v-else :slug="slug" />
	</div>
</template>
