export type ShoeCategory
	= | "running"
		| "sneakers"
		| "loafers"
		| "boots"
		| "slides"
		| "trail"
		| "kids"
		| "care";

export type ShoeTag = "new" | "bestseller" | "sale";
export type ShoeGender = "men" | "women" | "unisex";
export type ShoeTint = "primary" | "warning" | "chart-3" | "chart-5" | "secondary" | "accent";

export interface Colorway {
	name: string;
	code: string;
	swatch: string;
	image?: string;
	images?: string[];
}

export interface Shoe {
	id: string;
	name: string;
	brand: string;
	category: ShoeCategory;
	price: number;
	compareAt?: number;
	discount?: number;
	tags: ShoeTag[];
	gender: ShoeGender;
	material: string;
	fit: string;
	rating: number;
	reviewCount: number;
	tint: ShoeTint;
	accent: string;
	colour?: string;
	seller?: string;
	condition?: "new" | "refurbished";
	shipsIn?: "express" | "standard";
	sizes: number[];
	image?: string;
	images: string[];
	colorways?: Colorway[];
}

export interface Category {
	slug: ShoeCategory;
	label: string;
	icon: string;
}

export const categories: Category[] = [
	{ slug: "running", label: "Running", icon: "i-lucide-footprints" },
	{ slug: "sneakers", label: "Sneakers", icon: "i-lucide-sparkles" },
	{ slug: "loafers", label: "Loafers", icon: "i-lucide-briefcase" },
	{ slug: "boots", label: "Boots", icon: "i-lucide-mountain" },
	{ slug: "slides", label: "Slides", icon: "i-lucide-sun" },
	{ slug: "trail", label: "Trail", icon: "i-lucide-compass" },
	{ slug: "kids", label: "Kids", icon: "i-lucide-baby" },
	{ slug: "care", label: "Care Kits", icon: "i-lucide-spray-can" },
];

export const categoryLabel = (slug: ShoeCategory) =>
	categories.find(c => c.slug === slug)?.label ?? slug;

const EU_SIZES = [39, 40, 41, 42, 43, 44, 45, 46, 47, 48];

const shoeImgs = (folder: string, ...files: string[]) =>
	files.map(f => `/images/shoes/${folder}/${f}`);

export const shoes: Shoe[] = [
	{
		id: "aero-knit-01",
		name: "AeroKnit Runner",
		brand: "StrideLab",
		category: "running",
		price: 129,
		compareAt: 169,
		discount: 24,
		tags: ["bestseller", "sale"],
		gender: "unisex",
		material: "Engineered knit",
		fit: "True to size",
		rating: 4.8,
		reviewCount: 2314,
		tint: "primary",
		accent: "text-primary",
		sizes: EU_SIZES,
		colour: "Blush Pink",
		seller: "StrideLab Official",
		condition: "new",
		shipsIn: "express",
		image: "/images/shoes/10. Blush Pink Knit Running Trainer/Gemini_Generated_Image_2c1b0515f7fe3dea(5).png",
		images: shoeImgs("10. Blush Pink Knit Running Trainer",
			"Gemini_Generated_Image_2c1b0515f7fe3dea(5).png",
			"Gemini_Generated_Image_b69676e39aab48a3(9).png",
			"Gemini_Generated_Image_bda00cc6ca9a2bde(5).png",
			"Gemini_Generated_Image_d897fb31b46498a3(9).png"),
	},
	{
		id: "cloudcourt-02",
		name: "CloudCourt Low",
		brand: "NorthPeak",
		category: "sneakers",
		price: 95,
		compareAt: 119,
		discount: 20,
		tags: ["bestseller", "sale"],
		gender: "unisex",
		material: "Full-grain leather",
		fit: "Runs narrow",
		rating: 4.6,
		reviewCount: 1877,
		tint: "secondary",
		accent: "text-foreground",
		sizes: EU_SIZES,
		colour: "White",
		seller: "NorthPeak Flagship",
		condition: "new",
		shipsIn: "standard",
		image: "/images/shoes/1. Classic White Leather Sneaker/Gemini_Generated_Image_2c1b0515f7fe3dea(14).png",
		images: shoeImgs("1. Classic White Leather Sneaker",
			"Gemini_Generated_Image_2c1b0515f7fe3dea(14).png",
			"Gemini_Generated_Image_b69676e39aab48a3.png",
			"Gemini_Generated_Image_d897fb31b46498a3.png",
			"Gemini_Generated_Image_e9cc16bdec9a317d.png"),
	},
	{
		id: "terra-hike-03",
		name: "TerraGrip GTX",
		brand: "TrailWorks",
		category: "trail",
		price: 159,
		discount: 15,
		tags: ["new", "sale"],
		gender: "unisex",
		material: "Gore-Tex membrane",
		fit: "True to size",
		rating: 4.7,
		reviewCount: 642,
		tint: "chart-3",
		accent: "text-chart-3",
		sizes: EU_SIZES,
		colour: "Orange",
		seller: "TrailWorks Outlet",
		condition: "new",
		shipsIn: "standard",
		image: "/images/shoes/15. Orange & Black Trail-Running Shoe/Gemini_Generated_Image_d897fb31b46498a3(14).png",
		images: shoeImgs("15. Orange & Black Trail-Running Shoe",
			"Gemini_Generated_Image_d897fb31b46498a3(14).png",
			"Gemini_Generated_Image_b69676e39aab48a3(14).png",
			"Gemini_Generated_Image_bda00cc6ca9a2bde(10).png"),
	},
	{
		id: "metro-oxford-04",
		name: "Metro Oxford",
		brand: "AtelierNine",
		category: "loafers",
		price: 145,
		tags: ["new"],
		gender: "men",
		material: "Suede + leather",
		fit: "True to size",
		rating: 4.5,
		reviewCount: 318,
		tint: "warning",
		accent: "text-warning",
		sizes: EU_SIZES,
		colour: "Brown",
		seller: "AtelierNine Boutique",
		condition: "refurbished",
		shipsIn: "express",
		image: "/images/shoes/4. Brown Leather Wingtip Oxford/Gemini_Generated_Image_2c1b0515f7fe3dea(11).png",
		images: shoeImgs("4. Brown Leather Wingtip Oxford",
			"Gemini_Generated_Image_2c1b0515f7fe3dea(11).png",
			"Gemini_Generated_Image_b69676e39aab48a3(3).png",
			"Gemini_Generated_Image_d897fb31b46498a3(3).png",
			"Gemini_Generated_Image_e9cc16bdec9a317d(3).png"),
	},
	{
		id: "summit-ridge-05",
		name: "Summit Ridge GTX",
		brand: "TrailWorks",
		category: "boots",
		price: 189,
		compareAt: 229,
		discount: 17,
		tags: ["bestseller", "sale"],
		gender: "unisex",
		material: "Waterproof nubuck",
		fit: "Size up for thick socks",
		rating: 4.9,
		reviewCount: 1204,
		tint: "chart-5",
		accent: "text-chart-5",
		sizes: EU_SIZES,
		colour: "Olive",
		seller: "TrailWorks Official",
		condition: "new",
		shipsIn: "express",
		image: "/images/shoes/8. Olive Green Hiking Trail Boot/Gemini_Generated_Image_2c1b0515f7fe3dea(7).png",
		images: shoeImgs("8. Olive Green Hiking Trail Boot",
			"Gemini_Generated_Image_2c1b0515f7fe3dea(7).png",
			"Gemini_Generated_Image_b69676e39aab48a3(7).png",
			"Gemini_Generated_Image_bda00cc6ca9a2bde(3).png",
			"Gemini_Generated_Image_d897fb31b46498a3(7).png"),
	},
	{
		id: "drift-slide-06",
		name: "Drift Recovery Slide",
		brand: "StrideLab",
		category: "slides",
		price: 55,
		discount: 10,
		tags: ["new", "sale"],
		gender: "unisex",
		material: "Cork footbed",
		fit: "Runs large",
		rating: 4.4,
		reviewCount: 956,
		tint: "accent",
		accent: "text-accent-foreground",
		sizes: EU_SIZES,
		colour: "Mustard",
		seller: "StrideLab Store",
		condition: "new",
		shipsIn: "standard",
		image: "/images/shoes/12. Mustard Suede Driving Loafer/Gemini_Generated_Image_2c1b0515f7fe3dea(3).png",
		images: shoeImgs("12. Mustard Suede Driving Loafer",
			"Gemini_Generated_Image_2c1b0515f7fe3dea(3).png",
			"Gemini_Generated_Image_b69676e39aab48a3(11).png",
			"Gemini_Generated_Image_bda00cc6ca9a2bde(7).png",
			"Gemini_Generated_Image_d897fb31b46498a3(11).png"),
	},
	{
		id: "velvet-loafer-07",
		name: "Velvet Evening Loafer",
		brand: "AtelierNine",
		category: "loafers",
		price: 175,
		tags: ["new"],
		gender: "women",
		material: "Velvet + grosgrain",
		fit: "True to size",
		rating: 4.6,
		reviewCount: 214,
		tint: "primary",
		accent: "text-primary",
		sizes: EU_SIZES,
		colour: "Emerald",
		seller: "AtelierNine Official",
		condition: "new",
		shipsIn: "express",
		image: "/images/shoes/9. Emerald Green Suede High-Heeled Pump/Gemini_Generated_Image_2c1b0515f7fe3dea(6).png",
		images: shoeImgs("9. Emerald Green Suede High-Heeled Pump",
			"Gemini_Generated_Image_2c1b0515f7fe3dea(6).png",
			"Gemini_Generated_Image_b69676e39aab48a3(8).png",
			"Gemini_Generated_Image_bda00cc6ca9a2bde(4).png",
			"Gemini_Generated_Image_d897fb31b46498a3(8).png"),
	},
	{
		id: "junior-play-08",
		name: "Junior Play Runner",
		brand: "KidzStep",
		category: "kids",
		price: 65,
		compareAt: 79,
		discount: 18,
		tags: ["bestseller", "sale"],
		gender: "unisex",
		material: "Machine-washable mesh",
		fit: "Room to grow",
		rating: 4.7,
		reviewCount: 1430,
		tint: "chart-3",
		accent: "text-chart-3",
		sizes: [28, 29, 30, 31, 32, 33, 34, 35, 36],
		colour: "Yellow",
		seller: "KidzStep Official",
		condition: "new",
		shipsIn: "standard",
		image: "/images/shoes/7. Yellow & Black High-Top Basketball Sneaker/Gemini_Generated_Image_2c1b0515f7fe3dea(8).png",
		images: shoeImgs("7. Yellow & Black High-Top Basketball Sneaker",
			"Gemini_Generated_Image_2c1b0515f7fe3dea(8).png",
			"Gemini_Generated_Image_b69676e39aab48a3(6).png",
			"Gemini_Generated_Image_bda00cc6ca9a2bde(2).png",
			"Gemini_Generated_Image_d897fb31b46498a3(6).png"),
	},
	{
		id: "court-classic-09",
		name: "Court Classic 88",
		brand: "NorthPeak",
		category: "sneakers",
		price: 110,
		tags: ["bestseller"],
		gender: "unisex",
		material: "Canvas + suede",
		fit: "True to size",
		rating: 4.5,
		reviewCount: 3208,
		tint: "secondary",
		accent: "text-foreground",
		sizes: EU_SIZES,
		colour: "Black",
		seller: "NorthPeak Outlet",
		condition: "new",
		shipsIn: "standard",
		image: "/images/shoes/3. Black Suede Gum-Sole Sneaker/Gemini_Generated_Image_2c1b0515f7fe3dea(12).png",
		images: shoeImgs("3. Black Suede Gum-Sole Sneaker",
			"Gemini_Generated_Image_2c1b0515f7fe3dea(12).png",
			"Gemini_Generated_Image_b69676e39aab48a3(2).png",
			"Gemini_Generated_Image_d897fb31b46498a3(2).png",
			"Gemini_Generated_Image_e9cc16bdec9a317d(2).png"),
	},
	{
		id: "night-sole-10",
		name: "Night Runner Reflect",
		brand: "StrideLab",
		category: "running",
		price: 139,
		tags: ["new"],
		gender: "unisex",
		material: "Reflective knit",
		fit: "True to size",
		rating: 4.8,
		reviewCount: 187,
		tint: "chart-5",
		accent: "text-chart-5",
		sizes: EU_SIZES,
		colour: "Red",
		seller: "StrideLab Official",
		condition: "new",
		shipsIn: "express",
		image: "/images/shoes/2. Red Athletic Running Shoe/Gemini_Generated_Image_2c1b0515f7fe3dea(13).png",
		images: shoeImgs("2. Red Athletic Running Shoe",
			"Gemini_Generated_Image_2c1b0515f7fe3dea(13).png",
			"Gemini_Generated_Image_b69676e39aab48a3(1).png",
			"Gemini_Generated_Image_d897fb31b46498a3(1).png",
			"Gemini_Generated_Image_e9cc16bdec9a317d(1).png"),
	},
	{
		id: "rain-ready-11",
		name: "RainReady Chelsea",
		brand: "TrailWorks",
		category: "boots",
		price: 149,
		discount: 22,
		tags: ["sale"],
		gender: "unisex",
		material: "Water-repellent leather",
		fit: "True to size",
		rating: 4.3,
		reviewCount: 764,
		tint: "warning",
		accent: "text-warning",
		sizes: EU_SIZES,
		colour: "Tan",
		seller: "TrailWorks Store",
		condition: "new",
		shipsIn: "standard",
		image: "/images/shoes/5. Tan Suede Chelsea Boot/Gemini_Generated_Image_2c1b0515f7fe3dea(10).png",
		images: shoeImgs("5. Tan Suede Chelsea Boot",
			"Gemini_Generated_Image_2c1b0515f7fe3dea(10).png",
			"Gemini_Generated_Image_b69676e39aab48a3(4).png",
			"Gemini_Generated_Image_bda00cc6ca9a2bde.png",
			"Gemini_Generated_Image_d897fb31b46498a3(4).png"),
	},
	{
		id: "fresh-kit-12",
		name: "FreshStep Care Kit",
		brand: "MeNow Essentials",
		category: "care",
		price: 29,
		tags: ["bestseller"],
		gender: "unisex",
		material: "Brush, foam, protectant",
		fit: "One size",
		rating: 4.9,
		reviewCount: 5120,
		tint: "accent",
		accent: "text-accent-foreground",
		sizes: [40],
		colour: "Multicolor",
		seller: "MeNow Essentials",
		condition: "new",
		shipsIn: "express",
		images: [],
	},
];

export const shoeById = (id: string) => shoes.find(s => s.id === id);

// Accent-aware tint classes: every colored tint resolves through --primary
// so the whole storefront re-themes when the accent color changes.
export const tintBgClasses: Record<ShoeTint, string> = {
	primary: "bg-primary/12",
	secondary: "bg-secondary",
	warning: "bg-primary/8",
	"chart-3": "bg-primary/16",
	"chart-5": "bg-primary/6",
	accent: "bg-accent",
};

export const tintTextClasses: Record<ShoeTint, string> = {
	primary: "text-primary",
	secondary: "text-foreground",
	warning: "text-primary",
	"chart-3": "text-primary",
	"chart-5": "text-primary",
	accent: "text-accent-foreground",
};

export interface Brand {
	name: string;
	label: string;
	slug: string;
}

export const brands: Brand[] = [
	{ name: "StrideLab", label: "Cushioned performance", slug: "stridelab" },
	{ name: "NorthPeak", label: "Court classics", slug: "northpeak" },
	{ name: "TrailWorks", label: "Outdoor & waterproof", slug: "trailworks" },
	{ name: "AtelierNine", label: "Evening & tailoring", slug: "ateliernine" },
	{ name: "KidzStep", label: "Little feet", slug: "kidzstep" },
	{ name: "MeNow Essentials", label: "Care & accessories", slug: "menow-essentials" },
];

export interface Collection {
	slug: string;
	title: string;
	blurb: string;
	tint: ShoeTint;
	accent: string;
	items: string[];
}

export const collections: Collection[] = [
	{
		slug: "commute",
		title: "Commute",
		blurb: "All-day comfort for city miles",
		tint: "primary",
		accent: "text-primary",
		items: ["aero-knit-01", "metro-oxford-04", "court-classic-09"],
	},
	{
		slug: "gym",
		title: "Gym",
		blurb: "Stable, breathable training shoes",
		tint: "chart-3",
		accent: "text-chart-3",
		items: ["aero-knit-01", "drift-slide-06", "night-sole-10"],
	},
	{
		slug: "travel",
		title: "Travel",
		blurb: "Packable kicks that survive security",
		tint: "chart-5",
		accent: "text-chart-5",
		items: ["cloudcourt-02", "drift-slide-06", "rain-ready-11"],
	},
	{
		slug: "evening",
		title: "Evening",
		blurb: "Velvet loafers and polished silhouettes",
		tint: "warning",
		accent: "text-warning",
		items: ["velvet-loafer-07", "metro-oxford-04", "court-classic-09"],
	},
];

export interface Review {
	id: string;
	name: string;
	product: string;
	productId?: string;
	rating: number;
	title: string;
	body: string;
	sizeNote: string;
	verified: boolean;
	tint: ShoeTint;
	accent: string;
	fitVote?: "small" | "true" | "large" | "narrow" | "wide";
	photos?: number;
	time?: string;
}

export const reviews: Review[] = [
	{
		id: "r1",
		name: "Maya R.",
		product: "AeroKnit Runner",
		rating: 5,
		title: "Zero break-in",
		body: "Wore them on a 10k the first day. The knit breathes and the cushioning holds up after a full week of training.",
		sizeNote: "True to size, EU 41",
		verified: true,
		tint: "primary",
		accent: "text-primary",
	},
	{
		id: "r2",
		name: "Daniel K.",
		product: "Summit Ridge GTX",
		rating: 5,
		title: "Stayed dry in the rain",
		body: "Crossed two wet trails and my socks stayed dry. The lug grip on wet rock is genuinely impressive.",
		sizeNote: "Sized up for thick socks",
		verified: true,
		tint: "chart-5",
		accent: "text-chart-5",
	},
	{
		id: "r3",
		name: "Sofia L.",
		product: "Velvet Evening Loafer",
		rating: 4,
		title: "Wedding season approved",
		body: "Beautiful velvet and they break in fast. Wish the sole had a touch more cushioning for all-night dancing.",
		sizeNote: "True to size, EU 38",
		verified: true,
		tint: "warning",
		accent: "text-warning",
	},
	{
		id: "r4",
		name: "Omar T.",
		product: "CloudCourt Low",
		rating: 5,
		title: "Better than the logo pairs",
		body: "Clean leather, clean lines, and they survived a full season of daily wear. The free exchange saved me when I guessed narrow.",
		sizeNote: "Runs narrow, exchanged once",
		verified: true,
		tint: "secondary",
		accent: "text-foreground",
	},
	{
		id: "r5",
		name: "Aisha B.",
		product: "Junior Play Runner",
		rating: 5,
		title: "Finally, washable shoes",
		body: "Two months in, still bright after multiple washes. My kid outgrew them exactly as the fit guide promised.",
		sizeNote: "Room to grow worked",
		verified: true,
		tint: "chart-3",
		accent: "text-chart-3",
	},
	{
		id: "r6",
		name: "Jonas P.",
		product: "Night Runner Reflect",
		rating: 4,
		title: "Visible from 50 meters",
		body: "The reflective knit is no gimmick — cars actually see me now. Slightly snug through the midfoot on day one.",
		sizeNote: "Broke in after 3 runs",
		verified: true,
		tint: "chart-5",
		accent: "text-chart-5",
	},
];

export const sizeGuide = {
	euToUs: (eu: number) => Math.round((eu - 33) * 2 / 3 + 1),
	euToUk: (eu: number) => Math.round((eu - 33) * 2 / 3),
	widths: [
		{ code: "B", label: "Narrow", desc: "Slim foot, seek narrow lasts" },
		{ code: "D", label: "Medium", desc: "Standard width, our most common fit" },
		{ code: "2E", label: "Wide", desc: "Broader forefoot, order wide where offered" },
	],
	euSizes: EU_SIZES,
};

export const notifications = [
	{
		id: "n1",
		title: "Order shipped",
		body: "AeroKnit Runner · EU 43 is on its way",
		time: "12 min ago",
		read: false,
		href: "/orders",
	},
	{
		id: "n2",
		title: "Price drop",
		body: "TerraGrip GTX dropped 15% in your size",
		time: "1 h ago",
		read: false,
		href: "/",
	},
	{
		id: "n3",
		title: "Size exchange approved",
		body: "Return label for CloudCourt Low is ready",
		time: "Yesterday",
		read: true,
		href: "/orders?tab=returns",
	},
];

/* ------------------------------------------------------------------ */
/* Product detail page support                                         */
/* ------------------------------------------------------------------ */

// Colorways: every shoe gets at least a Core + Studio variant. `image`
// overrides the gallery shot; otherwise the base shoe image is reused.
export function colorwaysFor(shoe: Shoe): Colorway[] {
	if (shoe.colorways?.length) return shoe.colorways;
	const imgs = shoe.images.length ? shoe.images : shoe.image ? [shoe.image] : [];
	const prefix = shoe.id.slice(0, 3).toUpperCase();
	const studioLead = imgs.length > 1 ? [imgs[1], ...imgs.filter((_, i) => i !== 1)] : imgs;
	return [
		{ name: "Core", code: `${prefix}-CORE`, swatch: "bg-primary", image: imgs[0], images: imgs },
		{
			name: "Studio",
			code: `${prefix}-STU`,
			swatch: "bg-secondary-foreground/60",
			image: studioLead[0],
			images: studioLead,
		},
	];
}

export function skuFor(shoe: Shoe, colorwayCode?: string) {
	return `${shoe.id.toUpperCase()}-${colorwayCode ?? colorwaysFor(shoe)[0].code}`;
}

// Deterministic per-size stock so SSR/CSR agree.
export function stockForSize(shoe: Shoe, size: number) {
	const seed = shoe.id.split("").reduce((a, c) => a + c.charCodeAt(0), 0) + size;
	const r = seed % 10;
	if (r < 3) return { label: "In stock", tone: "ok" as const };
	if (r < 6) return { label: "Low stock — 3 left", tone: "low" as const };
	if (r < 8) return { label: "Only 1 left", tone: "low" as const };
	return { label: "Out of stock", tone: "out" as const };
}

export function sizeUnitConversions(size: number, unit: "eu" | "us" | "uk") {
	// shoe.sizes are EU; convert to US/UK for display
	const us = Math.round((size - 33) * 2 / 3 + 1);
	const uk = Math.round((size - 33) * 2 / 3);
	if (unit === "us") return us;
	if (unit === "uk") return uk;
	return size;
}

export interface ProductAddOn {
	id: string;
	name: string;
	detail: string;
	price: number;
	icon: string;
	productId?: string;
	size?: number;
}

export const productAddOns: ProductAddOn[] = [
	{
		id: "addon-care",
		name: "FreshStep Care Kit",
		detail: "Foam cleaner, brush & protectant",
		price: 29,
		icon: "i-lucide-spray-can",
		productId: "fresh-kit-12",
		size: 40,
	},
	{
		id: "addon-socks",
		name: "Grip Performance Socks ×2",
		detail: "Cushioned, moisture-wicking",
		price: 18,
		icon: "i-lucide-shoe-print",
	},
	{
		id: "addon-insoles",
		name: "Arch Support Insoles",
		detail: "Trim-to-fit, shock absorbing",
		price: 24,
		icon: "i-lucide-layers",
	},
	{
		id: "addon-laces",
		name: "Flat Laces (Reflective)",
		detail: "48\" · recycled polyester",
		price: 12,
		icon: "i-lucide-ribbon",
	},
];

export const addOnById = (id: string) => productAddOns.find(a => a.id === id);

export interface ProductQA {
	id: string;
	productId?: string;
	question: string;
	answer?: string;
	author: string;
	votes: number;
	time: string;
}

export const productQA: ProductQA[] = [
	{
		id: "qa1",
		productId: "aero-knit-01",
		question: "Do these run true to size for wide feet?",
		answer: "They fit true to size in a D width. If you're 2E, consider the Studio colorway which has a roomier toe box.",
		author: "Maya R.",
		votes: 24,
		time: "2 weeks ago",
	},
	{
		id: "qa2",
		productId: "aero-knit-01",
		question: "Are they good for standing all day?",
		answer: "Yes — the midsole keeps its cushioning after 8+ hour shifts. Several nurses in the reviews mention this.",
		author: "Dev P.",
		votes: 11,
		time: "1 month ago",
	},
	{
		id: "qa3",
		productId: "terra-hike-03",
		question: "Is the GTX membrane actually waterproof?",
		answer: "Yes, it's a real Gore-Tex membrane — tested waterproof to 20,000mm. Breathable too.",
		author: "TrailNut",
		votes: 18,
		time: "3 weeks ago",
	},
	{
		id: "qa4",
		productId: "terra-hike-03",
		question: "Can I machine wash them?",
		answer: "No — wipe clean and air dry. Machine washing degrades the membrane and voids the warranty.",
		author: "MeNow Support",
		votes: 9,
		time: "1 month ago",
	},
	{
		id: "qa5",
		question: "Do you ship internationally?",
		answer: "We ship to 40+ countries. Duties are calculated at checkout; EU orders arrive in 3–6 business days.",
		author: "MeNow Support",
		votes: 47,
		time: "2 months ago",
	},
	{
		id: "qa6",
		question: "What's the return policy?",
		answer: "30-day free exchanges and returns. Print the prepaid label from your order page — no questions asked.",
		author: "MeNow Support",
		votes: 62,
		time: "2 months ago",
	},
];

export const qaFor = (productId: string) =>
	productQA.filter(q => q.productId === productId || !q.productId);

// Extra reviews so each PDP has product-specific content.
export const productReviews: Review[] = [
	{
		id: "pr1",
		name: "Elena V.",
		product: "AeroKnit Runner",
		productId: "aero-knit-01",
		rating: 5,
		title: "Lightweight and springy",
		body: "Weighs almost nothing on foot. The knit upper hugs without squeezing and it still breathes on warm days.",
		sizeNote: "True to size, EU 42",
		verified: true,
		tint: "primary",
		accent: "text-primary",
		fitVote: "true",
	},
	{
		id: "pr2",
		name: "Chris W.",
		product: "TerraGrip GTX",
		productId: "terra-hike-03",
		rating: 4,
		title: "Great grip, snug toe",
		body: "Outsole bites well on loose scree. Toe box is snug if you have wide forefeet — went half size up.",
		sizeNote: "Half size up, EU 44",
		verified: true,
		tint: "chart-3",
		accent: "text-chart-3",
		fitVote: "small",
	},
	{
		id: "pr3",
		name: "Priya N.",
		product: "Velvet Evening Loafer",
		productId: "velvet-loafer-07",
		rating: 5,
		title: "Compliments every time",
		body: "Wore them to a wedding and three people asked where they're from. The velvet is deep and rich in person.",
		sizeNote: "True to size, EU 39",
		verified: true,
		tint: "warning",
		accent: "text-warning",
		fitVote: "true",
	},
	{
		id: "pr4",
		name: "Sam T.",
		product: "CloudCourt Low",
		productId: "cloudcourt-02",
		rating: 4,
		title: "Clean silhouette, firm sole",
		body: "Looks sharper than expected. Sole is firmer than my old runners — fine for casual wear.",
		sizeNote: "Runs narrow, exchanged once",
		verified: true,
		tint: "secondary",
		accent: "text-foreground",
		fitVote: "narrow",
	},
	{
		id: "pr5",
		name: "Hannah G.",
		product: "Summit Ridge GTX",
		productId: "summit-ridge-05",
		rating: 5,
		title: "Survived a Scottish week",
		body: "Rain, mud, and cobblestones — feet stayed dry and the boots still look nearly new.",
		sizeNote: "Sized up for thick socks",
		verified: true,
		tint: "chart-5",
		accent: "text-chart-5",
		fitVote: "true",
	},
];

export const allReviews: Review[] = [...reviews, ...productReviews];

export const reviewsFor = (productId: string, productName: string) =>
	allReviews.filter(r => r.productId === productId || r.product === productName);
