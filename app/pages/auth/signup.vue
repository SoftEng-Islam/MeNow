<!--
Sign Up Page

	Components used:
	- BaseInput (UFormField + UInput, with password toggle)
	- BaseBtn (UButton wrapper with loading text)
	- FormError (form-level error banner)

	Packages used:
	- @nuxt/ui: UForm, UCheckbox and icons
	- zod: schema validation (UForm accepts Zod schemas directly)
-->
<script lang="ts" setup>
import type { FetchError } from "ofetch";
import * as z from "zod";
import type { FormSubmitEvent } from "@nuxt/ui";
import logo from "~/assets/images/menow-logo.svg";

definePageMeta({
	layout: "auth",
	// middleware: "guest", // optional: redirect logged-in users away from this page
});

useSeoMeta({
	title: "Create account",
	description: "Create your MeNow account.",
});

// Password rules live here, not on the login page.
const schema = z
	.object({
		name: z.string().trim().max(80, "Keep your name under 80 characters."),
		email: z
			.string()
			.trim()
			.min(1, "Enter your email address.")
			.email("That email doesn’t look right. Check for typos."),
		password: z
			.string()
			.min(8, "Use at least 8 characters.")
			.max(128, "Use 128 characters or fewer."),
		confirmPassword: z.string().min(1, "Confirm your password."),
	})
	.refine((data) => data.password === data.confirmPassword, {
		message: "Passwords don’t match.",
		path: ["confirmPassword"],
	});

type Schema = z.output<typeof schema>;

const state = reactive<Schema>({
	name: "",
	email: "",
	password: "",
	confirmPassword: "",
});

const loading = ref(false);
const formError = ref("");

async function onSubmit(event: FormSubmitEvent<Schema>) {
	formError.value = "";
	loading.value = true;
	try {
		const { name, email, password } = event.data;
		// TODO: replace with your real endpoint
		await $fetch("/api/auth/signup", {
			method: "POST",
			body: { name: name || undefined, email, password },
		});
		await navigateTo("/");
	} catch (err) {
		const status = (err as FetchError).statusCode;
		if (status === 409) {
			formError.value = "An account with this email already exists.";
		} else if (status === 429) {
			formError.value = "Too many attempts. Wait a minute and try again.";
		} else {
			formError.value = "Something went wrong. Try again in a moment.";
		}
	} finally {
		loading.value = false;
	}
}

function onSocialLogin(provider: "github" | "google") {
	// TODO: replace with your real OAuth route
	navigateTo(`/api/auth/${provider}`, { external: true });
}
</script>

<template>
	<div
		class="auth-layout grid min-h-dvh bg-background text-foreground lg:grid-cols-2"
	>
		<!-- Brand panel (desktop only) -->
		<aside
			class="relative hidden flex-col justify-between overflow-hidden bg-primary p-12 text-primary-foreground lg:flex"
		>
			<div
				class="pointer-events-none absolute inset-0 opacity-[0.08]"
				style="
					background-image:
						linear-gradient(currentColor 1px, transparent 1px),
						linear-gradient(
							90deg,
							currentColor 1px,
							transparent 1px
						);
					background-size: 48px 48px;
				"
				aria-hidden="true"
			/>

			<NuxtLink to="/" class="relative inline-flex w-fit">
				<img :src="logo" alt="MeNow" class="h-20 w-auto" />
			</NuxtLink>

			<figure class="relative max-w-md space-y-4">
				<blockquote
					class="text-3xl font-semibold leading-tight tracking-tight"
				>
					Start your notebook. Everything you build deserves a place.
				</blockquote>
				<figcaption class="text-sm text-primary-foreground/80">
					Set up your account in under a minute.
				</figcaption>
			</figure>

			<p class="relative text-xs text-primary-foreground/80">
				© {{ new Date().getFullYear() }} MeNow
			</p>
		</aside>

		<!-- Form panel -->
		<main class="flex items-center justify-center px-6 py-12 sm:px-12">
			<div class="w-full max-w-sm space-y-8">
				<!-- Logo (mobile only, the brand panel is hidden there) -->
				<NuxtLink to="/" class="inline-flex lg:hidden">
					<img :src="logo" alt="MeNow" class="h-12 w-auto" />
				</NuxtLink>

				<header class="space-y-2">
					<h1 class="text-2xl font-semibold tracking-tight">
						Create your account
					</h1>
					<p class="text-sm text-muted-foreground">
						Already have an account?
						<!-- Adjust this route to match your sign-in page -->
						<NuxtLink
							to="/auth/signin"
							class="font-medium text-foreground underline-offset-4 hover:underline"
						>
							Log in
						</NuxtLink>
					</p>
				</header>

				<!-- Social -->
				<div class="grid grid-cols-2 gap-3">
					<BaseBtn
						variant="outline"
						color="neutral"
						icon="i-simple-icons-github"
						@click="onSocialLogin('github')"
					>
						GitHub
					</BaseBtn>
					<BaseBtn
						variant="outline"
						color="neutral"
						icon="i-logos-google-icon"
						@click="onSocialLogin('google')"
					>
						Google
					</BaseBtn>
				</div>

				<div
					class="flex items-center gap-3 text-xs text-muted-foreground"
				>
					<span class="h-px flex-1 bg-border" />
					or use your email
					<span class="h-px flex-1 bg-border" />
				</div>

				<!-- Form -->
				<UForm
					:schema="schema"
					:state="state"
					class="space-y-5"
					@submit="onSubmit"
				>
					<FormError :message="formError" />

					<BaseInput
						v-model="state.name"
						name="name"
						label="Name (optional)"
						autocomplete="name"
						placeholder="Your name"
					/>

					<BaseInput
						v-model="state.email"
						name="email"
						label="Email"
						type="email"
						autocomplete="email"
						placeholder="you@example.com"
						required
					/>

					<BaseInput
						v-model="state.password"
						name="password"
						label="Password"
						type="password"
						help="At least 8 characters."
						autocomplete="new-password"
						placeholder="Create a password"
						required
					/>

					<BaseInput
						v-model="state.confirmPassword"
						name="confirmPassword"
						label="Confirm password"
						type="password"
						autocomplete="new-password"
						placeholder="Repeat your password"
						required
					/>

					<BaseBtn
						type="submit"
						block
						:loading="loading"
						loading-text="Creating account…"
					>
						Create account
					</BaseBtn>
				</UForm>

				<p class="text-center text-xs text-muted-foreground">
					By creating an account, you agree to the
					<NuxtLink
						to="/terms"
						class="underline underline-offset-4 hover:text-foreground"
					>
						Terms
					</NuxtLink>
					and
					<NuxtLink
						to="/privacy"
						class="underline underline-offset-4 hover:text-foreground"
					>
						Privacy Policy</NuxtLink
					>.
				</p>
			</div>
		</main>
	</div>
</template>
