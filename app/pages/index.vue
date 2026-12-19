<script setup lang="ts">
useSeoMeta({
	title: "MeNow — Footwear for every mile",
	description:
		"Shop authenticated sneakers, boots, loafers and trail shoes. Free exchanges, fast shipping, sized right the first time.",
});

const catalog = useCatalogStore();
onMounted(() => catalog.hydrate());
</script>

<template>
	<div>
		<HomeHeroBannerSection />
		<HomeQuickCategoryStrip />
		<HomeFlashDropsCarouselSection />
		<HomeSplitEditorialFeature />
		<HomeTrendingCatalogGrid />
		<HomeBrandWallSection />
		<HomeOccasionLookbookSection />
		<HomeBundleDealsBanner />
		<HomeSizeAndFitGuideSection />
		<HomeCustomerReviewsMarquee />
		<HomeTrustAndReturnsBar />
		<HomeNewsletterCtaSection />
	</div>
</template>
