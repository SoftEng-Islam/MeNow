// https://nuxt.com/docs/api/configuration/nuxt-config

import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
	modules: [
		"@nuxt/eslint",
		"@nuxt/fonts",
		"@nuxt/hints",
		"@nuxt/icon",
		"@nuxt/image",
		"@nuxtjs/better-auth",
		"@nuxtjs/color-mode",
		"@nuxtjs/i18n",
		"@nuxtjs/seo",
		"@vueuse/nuxt",
		"shadcn-nuxt",
		"@nuxt/ui",
		"@pinia/nuxt",
	],
	devtools: { enabled: true },
	app: {
		pageTransition: { name: "page", mode: "out-in" },
		baseURL: process.env.NUXT_APP_BASE_URL || "/",
	},
	alias: {
		"@lib": fileURLToPath(new URL("./lib", import.meta.url)),
	},
	css: ["~/assets/css/main.css"],
	site: {
		url: process.env.NUXT_PUBLIC_SITE_URL || "https://menow.now",
		name: "MeNow",
		description:
			"Ecomerce platform for buying and selling products online. Discover a wide range of products and enjoy a seamless shopping experience.",
		defaultLocale: "en",
		trailingSlash: true,
	},
	colorMode: {
		preference: "dark",
		classSuffix: "",
	},
	icon: {
		serverBundle: false,
	},
	routeRules: {
		"/": { prerender: true },
		"/products/**": { swr: 3600, cache: { varies: ["accept"] } },
		"/blog/**": { isr: false },
		"/admin/**": { ssr: false, robots: false },
		"/api/**": { cors: true },
		"/old-page": { redirect: "/new-page" },
	},
	compatibilityDate: "2025-07-15",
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
	// This configuration tells the module not to reach out to the internet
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
		],
	},
	i18n: {
		locales: [
			{ code: "en", language: "en-US", name: "English", dir: "ltr" },
			{ code: "ar", language: "ar-EG", name: "العربية", dir: "rtl" },
		],
		defaultLocale: "en",
		strategy: "prefix_except_default",
	},
	ogImage: {
		zeroRuntime: true, // Disables dynamic server-side image generation
	},
	components: {
		dirs: [
			// Only auto-scan non-ui component directories.
			// shadcn-nuxt handles app/components/ui via its own registration.
			{
				path: "~/components/layout",
				prefix: "",
			},
			{ path: "~/components/auth", pathPrefix: false },
			"~/components",
		],
	},
	shadcn: {
		/**
		 * Prefix for all the imported component.
		 * @default "Ui"
		 */
		prefix: "",
		/**
		 * Directory that the component lives in.
		 * Will respect the Nuxt aliases.
		 * @link https://nuxt.com/docs/api/nuxt-config#alias
		 * @default "@/components/ui"
		 */
		componentDir: "@/components/ui",
	},
});
