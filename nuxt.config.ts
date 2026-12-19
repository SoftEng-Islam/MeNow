// https://nuxt.com/docs/api/configuration/nuxt-config

import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
	/* ------------------------------------------------------------------ */
	/* Core                                                               */
	/* ------------------------------------------------------------------ */
	compatibilityDate: "2025-07-15",
	devtools: { enabled: true },

	modules: [
		// Order matters: i18n and SEO (which includes the sitemap) must come before content.
		"@nuxtjs/i18n", // keep before @nuxtjs/seo
		"@nuxtjs/seo",
		"@nuxt/content",

		// Everything else, alphabetical
		"@nuxt/eslint",
		"@nuxt/fonts",
		"@nuxt/hints",
		"@nuxt/icon",
		"@nuxt/image",
		"@nuxt/ui",
		"@nuxtjs/better-auth",
		"@nuxtjs/color-mode",
		"@pinia/nuxt",
		"@vueuse/nuxt",
		"shadcn-nuxt",
	],

	alias: {
		"@lib": fileURLToPath(new URL("./app/lib", import.meta.url)),
	},
	css: ["~/assets/css/main.css"],

	app: {
		baseURL: process.env.NUXT_APP_BASE_URL || "/",
		pageTransition: { name: "page", mode: "out-in" },
	},

	/* ------------------------------------------------------------------ */
	/* Components                                                         */
	/* ------------------------------------------------------------------ */
	components: {
		dirs: [
			// Only auto-scan non-ui component directories.
			// shadcn-nuxt handles app/components/ui via its own registration.
			{ path: "~/components/layout", prefix: "" },
			{ path: "~/components/auth", pathPrefix: false },
			{ path: "~/components/checkout", pathPrefix: false },
			{ path: "~/components/seller", pathPrefix: false },
			"~/components",
		],
	},

	shadcn: {
		// Prefix for all imported components (default: "Ui")
		prefix: "",
		// Directory the components live in (respects Nuxt aliases)
		// https://nuxt.com/docs/api/nuxt-config#alias
		componentDir: "@/components/ui",
	},

	/* ------------------------------------------------------------------ */
	/* UI, theme and fonts                                                */
	/* ------------------------------------------------------------------ */
	colorMode: {
		preference: "dark",
		classSuffix: "",
	},

	icon: {
		serverBundle: false,
	},

	// Fonts come from npm packages, so the module doesn't reach out to the internet
	fonts: {
		defaults: {
			weights: [400],
			styles: ["normal", "italic"],
			subsets: [
				"cyrillic-ext",
				"cyrillic",
				"greek-ext",
				"greek",
				"vietnamese",
				"latin-ext",
				"latin",
			],
		},
		processCSSVariables: true,
		families: [
			{
				name: "Karla",
				provider: "npm",
				global: true,
				weights: [400, 700],
			},
			{
				name: "Inter",
				provider: "npm",
				global: true,
				weights: [400, 700],
			},
			{
				name: "DM Sans",
				provider: "google",
				global: true,
				weights: [400, 500, 700],
			},
			{
				name: "Space Grotesk",
				provider: "google",
				global: true,
				weights: [500, 600, 700],
			},
		],
	},

	/* ------------------------------------------------------------------ */
	/* i18n                                                               */
	/* ------------------------------------------------------------------ */
	i18n: {
		locales: [
			{ code: "en", language: "en-US", name: "English", dir: "ltr" },
			{ code: "ar", language: "ar-EG", name: "العربية", dir: "rtl" },
		],
		defaultLocale: "en",
		strategy: "prefix_except_default",
	},

	/* ------------------------------------------------------------------ */
	/* SEO                                                                */
	/* ------------------------------------------------------------------ */
	site: {
		url: process.env.NUXT_PUBLIC_SITE_URL || "https://menow.now",
		name: "MeNow",
		description:
			"E-commerce platform for buying and selling products online. Discover a wide range of products and enjoy a seamless shopping experience.",
		defaultLocale: "en",
		trailingSlash: true,
	},

	ogImage: {
		zeroRuntime: true, // Disables dynamic server-side image generation
	},

	/* ------------------------------------------------------------------ */
	/* Routing and rendering                                              */
	/* ------------------------------------------------------------------ */
	routeRules: {
		"/": { prerender: true },
		"/products/**": { swr: 3600, cache: { varies: ["accept"] } },
		"/blog/**": { isr: false },
		"/admin/**": { ssr: false, robots: false },
		"/checkout": { ssr: false },
		"/api/**": { cors: true },
		"/old-page": { redirect: "/new-page" },
	},

	/* ------------------------------------------------------------------ */
	/* Build and tooling                                                  */
	/* ------------------------------------------------------------------ */
	vite: {
		plugins: [tailwindcss()],
		optimizeDeps: {
			include: ["@unhead/schema-org/vue"],
		},
	},

	eslint: {
		config: {
			stylistic: false,
		},
	},
});
