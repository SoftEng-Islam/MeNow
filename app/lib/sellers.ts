import {
	shoeById,
	shoes,
	type Shoe,
	type ShoeTint,
} from "~/lib/shoes";

export type SellerBadge = "verified" | "official";
export type SellerTab = "home" | "products" | "deals" | "reviews" | "about";

export interface SellerReview {
	id: string;
	author: string;
	initials: string;
	rating: number;
	title: string;
	body: string;
	date: string;
	verified: boolean;
	productName: string;
	helpful: number;
	sellerReply?: string;
}

export interface Seller {
	slug: string;
	name: string;
	brand: string;
	tagline: string;
	about: string;
	badge: SellerBadge;
	tint: ShoeTint;
	location: string;
	memberSince: string;
	rating: number;
	reviewCount: number;
	positiveFeedback: number;
	onTimeShipping: number;
	responseTime: string;
	ordersFulfilled: number;
	followers: number;
	businessRegistration: string;
	workingHours: string;
	shippingWindow: string;
	dispatchWindow: string;
	returnWindow: string;
	warranty: string;
	brands: string[];
	productIds?: string[];
	extraProductIds?: string[];
}

export const sellerCoverClasses: Record<ShoeTint, string> = {
	primary: "bg-gradient-to-br from-primary/25 via-primary/5 to-secondary",
	secondary: "bg-gradient-to-br from-secondary via-background to-accent",
	warning: "bg-gradient-to-br from-warning/20 via-warning/5 to-secondary",
	"chart-3": "bg-gradient-to-br from-chart-3/20 via-chart-3/5 to-secondary",
	"chart-5": "bg-gradient-to-br from-chart-5/20 via-chart-5/5 to-secondary",
	accent: "bg-gradient-to-br from-accent via-background to-secondary",
};

export const sellerAvatarClasses: Record<ShoeTint, string> = {
	primary: "bg-primary text-primary-foreground",
	secondary: "bg-secondary text-secondary-foreground",
	warning: "bg-warning text-warning-foreground",
	"chart-3": "bg-chart-3 text-primary-foreground",
	"chart-5": "bg-chart-5 text-primary-foreground",
	accent: "bg-accent text-accent-foreground",
};

export const sellerAccentClasses: Record<ShoeTint, string> = {
	primary: "text-primary",
	secondary: "text-foreground",
	warning: "text-warning",
	"chart-3": "text-chart-3",
	"chart-5": "text-chart-5",
	accent: "text-accent-foreground",
};

export function slugifySeller(name: string) {
	return name
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, "-")
		.replace(/(^-|-$)/g, "");
}

type SellerSeed = {
	name: string;
	brand: string;
	tagline: string;
	about: string;
	badge?: SellerBadge;
	tint?: ShoeTint;
	location: string;
	memberSince: string;
	rating: number;
	reviewCount: number;
	followers: number;
	positiveFeedback?: number;
	onTimeShipping?: number;
	responseTime?: string;
	ordersFulfilled?: number;
	businessRegistration?: string;
	workingHours?: string;
	shippingWindow?: string;
	dispatchWindow?: string;
	returnWindow?: string;
	warranty?: string;
	brands?: string[];
	productIds?: string[];
	extraProductIds?: string[];
};

function createSeller(seed: SellerSeed): Seller {
	const slug = slugifySeller(seed.name);
	return {
		slug,
		name: seed.name,
		brand: seed.brand,
		tagline: seed.tagline,
		about: seed.about,
		badge: seed.badge ?? "verified",
		tint: seed.tint ?? "primary",
		location: seed.location,
		memberSince: seed.memberSince,
		rating: seed.rating,
		reviewCount: seed.reviewCount,
		followers: seed.followers,
		positiveFeedback: seed.positiveFeedback ?? Math.round(88 + (seed.rating - 4.2) * 18),
		onTimeShipping: seed.onTimeShipping ?? Math.round(91 + (seed.rating - 4.3) * 10),
		responseTime: seed.responseTime ?? "under 2 hours",
		ordersFulfilled: seed.ordersFulfilled ?? Math.round(seed.reviewCount * 6.5),
		businessRegistration: seed.businessRegistration ?? `ME-${slug.slice(0, 6).toUpperCase()}-${String(seed.reviewCount).slice(0, 4)}`,
		workingHours: seed.workingHours ?? "Sun–Thu, 9:00–18:00",
		shippingWindow: seed.shippingWindow ?? "2–5 business days",
		dispatchWindow: seed.dispatchWindow ?? "Within 24 hours",
		returnWindow: seed.returnWindow ?? "30 days free returns & exchanges",
		warranty: seed.warranty ?? "2-year manufacturing warranty",
		brands: seed.brands ?? [seed.brand],
		productIds: seed.productIds,
		extraProductIds: seed.extraProductIds,
	};
}

export const sellers: Seller[] = [
	createSeller({
		name: "StrideLab Official",
		brand: "StrideLab",
		tagline: "Performance running, engineered for daily miles.",
		about:
			"StrideLab Official is the flagship storefront for StrideLab performance running and recovery footwear. Every pair is authenticated, size-checked, and backed by MeNow buyer protection.",
		badge: "official",
		tint: "primary",
		location: "Cairo, Egypt",
		memberSince: "March 2021",
		rating: 4.8,
		reviewCount: 12840,
		followers: 18400,
		positiveFeedback: 97,
		onTimeShipping: 96,
		responseTime: "under 1 hour",
		ordersFulfilled: 84200,
		businessRegistration: "ME-SL-2021-0417",
		shippingWindow: "1–3 business days",
		dispatchWindow: "Same-day dispatch before 3 PM",
		returnWindow: "30-day free size exchanges",
		warranty: "2-year sole warranty",
		brands: ["StrideLab"],
		extraProductIds: ["fresh-kit-12"],
	}),
	createSeller({
		name: "NorthPeak Flagship",
		brand: "NorthPeak",
		tagline: "Court classics, clean leather, everyday wear.",
		about:
			"NorthPeak Flagship brings the full NorthPeak court collection to MeNow. Expect premium leather, consistent sizing, and a dedicated fit desk for exchanges.",
		badge: "official",
		tint: "secondary",
		location: "Alexandria, Egypt",
		memberSince: "June 2020",
		rating: 4.7,
		reviewCount: 9320,
		followers: 12100,
		positiveFeedback: 95,
		onTimeShipping: 94,
		responseTime: "under 2 hours",
		ordersFulfilled: 61800,
		businessRegistration: "ME-NP-2020-0912",
		shippingWindow: "2–4 business days",
		dispatchWindow: "Within 24 hours",
		returnWindow: "30-day free returns",
		warranty: "1-year manufacturing warranty",
		brands: ["NorthPeak"],
		extraProductIds: ["fresh-kit-12"],
	}),
	createSeller({
		name: "TrailWorks Outlet",
		brand: "TrailWorks",
		tagline: "Outdoor-ready pairs at outlet prices.",
		about:
			"TrailWorks Outlet stocks previous-season trail and hiking styles at reduced prices. All pairs are new, inspected, and covered by the same MeNow return window.",
		badge: "verified",
		tint: "chart-3",
		location: "Sharm El-Sheikh, Egypt",
		memberSince: "January 2022",
		rating: 4.5,
		reviewCount: 5210,
		followers: 6800,
		positiveFeedback: 93,
		onTimeShipping: 91,
		responseTime: "under 3 hours",
		ordersFulfilled: 31200,
		businessRegistration: "ME-TW-2022-0188",
		shippingWindow: "2–5 business days",
		dispatchWindow: "Within 48 hours",
		returnWindow: "30-day returns, free exchanges",
		warranty: "1-year outdoor use warranty",
		brands: ["TrailWorks"],
		extraProductIds: ["fresh-kit-12"],
	}),
	createSeller({
		name: "AtelierNine Boutique",
		brand: "AtelierNine",
		tagline: "Tailored loafers and evening silhouettes.",
		about:
			"AtelierNine Boutique curates small-batch loafers and occasion shoes for men and women. Each order is packed by hand and includes a fabric care sachet.",
		badge: "verified",
		tint: "warning",
		location: "New Cairo, Egypt",
		memberSince: "September 2021",
		rating: 4.6,
		reviewCount: 2840,
		followers: 4300,
		positiveFeedback: 94,
		onTimeShipping: 92,
		responseTime: "under 4 hours",
		ordersFulfilled: 17600,
		businessRegistration: "ME-AN-2021-0733",
		shippingWindow: "2–4 business days",
		dispatchWindow: "Next business day",
		returnWindow: "21-day returns on unworn pairs",
		warranty: "1-year stitching warranty",
		brands: ["AtelierNine"],
		extraProductIds: ["fresh-kit-12"],
	}),
	createSeller({
		name: "TrailWorks Official",
		brand: "TrailWorks",
		tagline: "Waterproof trail gear, tested beyond the city.",
		about:
			"TrailWorks Official is the brand's main MeNow storefront for waterproof hiking boots and trail-running shoes. Products ship from the brand's Cairo fulfilment centre.",
		badge: "official",
		tint: "chart-3",
		location: "Cairo, Egypt",
		memberSince: "November 2019",
		rating: 4.8,
		reviewCount: 15600,
		followers: 22100,
		positiveFeedback: 97,
		onTimeShipping: 96,
		responseTime: "under 1 hour",
		ordersFulfilled: 97400,
		businessRegistration: "ME-TW-2019-0042",
		shippingWindow: "1–3 business days",
		dispatchWindow: "Same-day dispatch before 2 PM",
		returnWindow: "30-day free returns & exchanges",
		warranty: "2-year waterproofing warranty",
		brands: ["TrailWorks"],
		extraProductIds: ["fresh-kit-12"],
	}),
	createSeller({
		name: "StrideLab Store",
		brand: "StrideLab",
		tagline: "Everyday StrideLab pairs, sized and ready.",
		about:
			"StrideLab Store is a verified MeNow seller focused on core StrideLab colours and sizes. Fast dispatch, honest stock counts, and easy exchanges.",
		badge: "verified",
		tint: "primary",
		location: "Giza, Egypt",
		memberSince: "February 2022",
		rating: 4.4,
		reviewCount: 3120,
		followers: 2900,
		positiveFeedback: 91,
		onTimeShipping: 90,
		responseTime: "under 5 hours",
		ordersFulfilled: 14300,
		businessRegistration: "ME-SL-2022-0641",
		shippingWindow: "2–5 business days",
		dispatchWindow: "Within 48 hours",
		returnWindow: "30-day returns",
		warranty: "1-year manufacturing warranty",
		brands: ["StrideLab"],
		extraProductIds: ["fresh-kit-12"],
	}),
	createSeller({
		name: "AtelierNine Official",
		brand: "AtelierNine",
		tagline: "The full AtelierNine collection, direct from the atelier.",
		about:
			"AtelierNine Official is the brand's direct storefront for leather loafers, velvet evening shoes, and limited seasonal colourways.",
		badge: "official",
		tint: "warning",
		location: "Cairo, Egypt",
		memberSince: "July 2020",
		rating: 4.8,
		reviewCount: 6740,
		followers: 8900,
		positiveFeedback: 97,
		onTimeShipping: 95,
		responseTime: "under 2 hours",
		ordersFulfilled: 38900,
		businessRegistration: "ME-AN-2020-0219",
		shippingWindow: "1–3 business days",
		dispatchWindow: "Same-day dispatch before 4 PM",
		returnWindow: "30-day free exchanges",
		warranty: "2-year craftsmanship warranty",
		brands: ["AtelierNine"],
		extraProductIds: ["fresh-kit-12"],
	}),
	createSeller({
		name: "KidzStep Official",
		brand: "KidzStep",
		tagline: "Little feet, big adventures, washable shoes.",
		about:
			"KidzStep Official makes machine-washable kids' shoes with room-to-grow sizing. The store team can help with size checks before you order.",
		badge: "official",
		tint: "chart-5",
		location: "Cairo, Egypt",
		memberSince: "April 2021",
		rating: 4.7,
		reviewCount: 4890,
		followers: 5400,
		positiveFeedback: 96,
		onTimeShipping: 94,
		responseTime: "under 2 hours",
		ordersFulfilled: 26700,
		businessRegistration: "ME-KS-2021-0356",
		shippingWindow: "2–4 business days",
		dispatchWindow: "Within 24 hours",
		returnWindow: "30-day free size exchanges",
		warranty: "1-year wash-and-wear warranty",
		brands: ["KidzStep"],
	}),
	createSeller({
		name: "NorthPeak Outlet",
		brand: "NorthPeak",
		tagline: "Court favourites with outlet pricing.",
		about:
			"NorthPeak Outlet carries end-of-season NorthPeak sneakers at reduced prices. Stock is limited and sizes move quickly.",
		badge: "verified",
		tint: "secondary",
		location: "Alexandria, Egypt",
		memberSince: "May 2022",
		rating: 4.3,
		reviewCount: 2450,
		followers: 2100,
		positiveFeedback: 90,
		onTimeShipping: 89,
		responseTime: "under 6 hours",
		ordersFulfilled: 11200,
		businessRegistration: "ME-NP-2022-0771",
		shippingWindow: "3–5 business days",
		dispatchWindow: "Within 48 hours",
		returnWindow: "21-day returns",
		warranty: "1-year manufacturing warranty",
		brands: ["NorthPeak"],
		extraProductIds: ["fresh-kit-12"],
	}),
	createSeller({
		name: "TrailWorks Store",
		brand: "TrailWorks",
		tagline: "Trail essentials for weekend escapes.",
		about:
			"TrailWorks Store is a verified reseller of TrailWorks boots and trail shoes, with a focus on quick dispatch and clear condition notes.",
		badge: "verified",
		tint: "chart-3",
		location: "Hurghada, Egypt",
		memberSince: "August 2023",
		rating: 4.4,
		reviewCount: 1980,
		followers: 1800,
		positiveFeedback: 92,
		onTimeShipping: 90,
		responseTime: "under 4 hours",
		ordersFulfilled: 8600,
		businessRegistration: "ME-TW-2023-0918",
		shippingWindow: "2–5 business days",
		dispatchWindow: "Within 48 hours",
		returnWindow: "30-day returns",
		warranty: "1-year manufacturing warranty",
		brands: ["TrailWorks"],
		extraProductIds: ["fresh-kit-12"],
	}),
	createSeller({
		name: "MeNow Essentials",
		brand: "MeNow Essentials",
		tagline: "Care kits and small essentials for longer shoe life.",
		about:
			"MeNow Essentials is the in-house care label for brushes, foams, protectants, and everyday shoe maintenance. Every kit is packed by the MeNow team.",
		badge: "official",
		tint: "accent",
		location: "Cairo, Egypt",
		memberSince: "January 2019",
		rating: 4.9,
		reviewCount: 5120,
		followers: 9600,
		positiveFeedback: 98,
		onTimeShipping: 97,
		responseTime: "under 1 hour",
		ordersFulfilled: 44100,
		businessRegistration: "ME-MN-2019-0001",
		shippingWindow: "1–3 business days",
		dispatchWindow: "Same-day dispatch before 3 PM",
		returnWindow: "30-day returns",
		warranty: "Satisfaction guarantee",
		brands: ["MeNow Essentials"],
		productIds: ["fresh-kit-12"],
	}),
	createSeller({
		name: "MeNow Official",
		brand: "MeNow",
		tagline: "The official MeNow marketplace storefront.",
		about:
			"MeNow Official brings together authenticated footwear and essentials from across the marketplace. Orders are fulfilled by MeNow with buyer protection on every purchase.",
		badge: "official",
		tint: "primary",
		location: "Cairo, Egypt",
		memberSince: "January 2019",
		rating: 4.8,
		reviewCount: 24500,
		followers: 32800,
		positiveFeedback: 97,
		onTimeShipping: 96,
		responseTime: "under 1 hour",
		ordersFulfilled: 184000,
		businessRegistration: "ME-MN-2019-0000",
		shippingWindow: "1–4 business days",
		dispatchWindow: "Same-day dispatch before 3 PM",
		returnWindow: "30-day free returns & exchanges",
		warranty: "2-year manufacturing warranty",
		brands: [...new Set(shoes.map(shoe => shoe.brand))],
		productIds: shoes.map(shoe => shoe.id),
	}),
];

export function sellerBySlug(slug: string) {
	const normalized = slug.trim().toLowerCase();
	return sellers.find(seller => seller.slug === normalized);
}

export function sellerByName(name: string) {
	const normalized = name.trim().toLowerCase();
	return sellers.find(seller => seller.name.toLowerCase() === normalized);
}

export function sellerSlug(name: string) {
	return sellerByName(name)?.slug ?? slugifySeller(name);
}

export function productsForSeller(seller: Seller): Shoe[] {
	const ids = new Set<string>([
		...(seller.productIds ?? []),
		...(seller.extraProductIds ?? []),
	]);
	if (!seller.productIds?.length) {
		for (const shoe of shoes) {
			if (seller.brands.includes(shoe.brand)) ids.add(shoe.id);
		}
	}
	return [...ids]
		.map(id => shoeById(id))
		.filter((shoe): shoe is Shoe => Boolean(shoe));
}

export function sellerCategories(seller: Seller) {
	return [...new Set(productsForSeller(seller).map(shoe => shoe.category))];
}

const ratingBreakdownPresets: Record<"excellent" | "great" | "good" | "fair", number[]> = {
	excellent: [84, 11, 3, 1.5, 0.5],
	great: [78, 15, 4, 2, 1],
	good: [66, 20, 8, 4, 2],
	fair: [58, 24, 10, 5, 3],
};

export function ratingBreakdownFor(seller: Seller) {
	const preset = seller.rating >= 4.75
		? ratingBreakdownPresets.excellent
		: seller.rating >= 4.55
			? ratingBreakdownPresets.great
			: seller.rating >= 4.35
				? ratingBreakdownPresets.good
				: ratingBreakdownPresets.fair;

	return preset.map((percent, index) => ({
		stars: 5 - index,
		percent,
		count: Math.round(seller.reviewCount * percent / 100),
	}));
}

type ReviewSeed = {
	author: string;
	rating: number;
	title: string;
	body: string;
	date: string;
	verified: boolean;
	helpful: number;
	reply?: string;
};

const reviewSeeds: ReviewSeed[] = [
	{
		author: "Mariam S.",
		rating: 5,
		title: "Dispatch was faster than promised",
		body: "Ordered on a Sunday evening and the parcel was handed to the courier the next morning. The box was sealed, the shoes were pristine, and the size matched the listing.",
		date: "2 days ago",
		verified: true,
		helpful: 24,
		reply: "Thank you, Mariam. We pack every order the same day when it lands before our cut-off.",
	},
	{
		author: "Omar H.",
		rating: 5,
		title: "Packaging felt genuinely premium",
		body: "Double-boxed, tissue-wrapped, and no scuffs on the pair. It is the kind of packaging that makes a gift feel ready to hand over.",
		date: "1 week ago",
		verified: true,
		helpful: 18,
		reply: "We appreciate that, Omar. Gift-ready packaging is part of the standard here.",
	},
	{
		author: "Nour A.",
		rating: 4,
		title: "Helpful sizing reply",
		body: "I asked whether to size up for a wide foot and got a clear answer with a measurement tip. The pair fits well, though the delivery took one extra day.",
		date: "1 week ago",
		verified: true,
		helpful: 12,
	},
	{
		author: "Youssef K.",
		rating: 5,
		title: "Exchange was painless",
		body: "Needed a different size and the return label arrived the same day. The replacement shipped before the original pair reached the warehouse.",
		date: "2 weeks ago",
		verified: true,
		helpful: 31,
		reply: "Glad the exchange worked out. We try to ship replacements as soon as the return is scanned.",
	},
	{
		author: "Salma R.",
		rating: 4,
		title: "Exactly as described",
		body: "The colour, material, and stitching all match the photos. I would have liked one more status update during transit, but the pair itself is excellent.",
		date: "3 weeks ago",
		verified: true,
		helpful: 9,
	},
	{
		author: "Karim M.",
		rating: 5,
		title: "Second order from this seller",
		body: "Consistent quality and no surprises. The seller remembered my size note from the previous order and confirmed it before dispatch.",
		date: "1 month ago",
		verified: true,
		helpful: 16,
	},
];

function initialsFor(name: string) {
	return name
		.split(/\s+/)
		.map(part => part.charAt(0))
		.join("")
		.slice(0, 2)
		.toUpperCase();
}

export function reviewsForSeller(seller: Seller, products: Shoe[] = []): SellerReview[] {
	const offset = seller.slug.split("").reduce((sum, char) => sum + char.charCodeAt(0), 0) % reviewSeeds.length;
	return Array.from({ length: 5 }, (_, index) => {
		const seed = reviewSeeds[(index + offset) % reviewSeeds.length];
		const product = products.length ? products[(index + offset) % products.length] : undefined;
		return {
			id: `${seller.slug}-review-${index + 1}`,
			author: seed.author,
			initials: initialsFor(seed.author),
			rating: seed.rating,
			title: seed.title,
			body: seed.body,
			date: seed.date,
			verified: seed.verified,
			productName: product?.name ?? "Store order",
			helpful: seed.helpful,
			sellerReply: seed.reply,
		};
	});
}

export function compactNumber(value: number) {
	return new Intl.NumberFormat("en", {
		notation: "compact",
		maximumFractionDigits: 1,
	}).format(value);
}
