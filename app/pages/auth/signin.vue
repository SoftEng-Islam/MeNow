<!--
Sign In Page

	Packages used:
	- @nuxt/ui:
		- URL: https://ui.nuxt.com/docs/components/form
		- UForm, UFormField, UInput, UButton, UAlert, UCheckbox and icons
		- icons: install @iconify-json/lucide, @iconify-json/simple-icons and
		  @iconify-json/logos so they are bundled locally
	- zod:
		- URL: https://www.npmjs.com/package/zod
		- schema validation (UForm accepts Zod schemas directly)
-->
<script lang="ts" setup>
import * as z from "zod";
import type { FormSubmitEvent } from "@nuxt/ui";
import logo from "~/assets/images/menow-logo.svg";

definePageMeta({
	layout: "auth",
	// middleware: "guest", // optional: redirect logged-in users away from this page
});

useSeoMeta({
	title: "Log in",
	description: "Log in to your MeNow account.",
});

// Login only checks that fields are filled in.
// Password rules (length, complexity) belong on the sign-up page.
const schema = z.object({
	email: z
		.string()
		.min(1, "Enter your email address.")
		.email("That email doesn’t look right. Check for typos."),
	password: z.string().min(1, "Enter your password."),
	remember: z.boolean(),
});

type Schema = z.output<typeof schema>;

const state = reactive<Schema>({
	email: "",
	password: "",
	remember: false,
});

const showPassword = ref(false);
const loading = ref(false);
const formError = ref("");

async function onSubmit(event: FormSubmitEvent<Schema>) {
	formError.value = "";
	loading.value = true;
	try {
		// TODO: replace with your real endpoint
		await $fetch("/api/auth/login", {
			method: "POST",
			body: event.data,
		});
		await navigateTo("/");
	} catch (err: any) {
		const status = err?.statusCode ?? err?.status;
		if (status === 401) {
			formError.value = "Wrong email or password. Try again.";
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
					Write it down once. Find it every time you need it.
				</blockquote>
				<figcaption class="text-sm text-primary-foreground/80">
					Notes, guides and build logs, all in one place.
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
						Log in to your account
					</h1>
					<p class="text-sm text-muted-foreground">
						New here?
						<NuxtLink
							to="/auth/signup"
							class="font-medium text-foreground underline-offset-4 hover:underline"
						>
							Create an account
						</NuxtLink>
					</p>
				</header>

				<!-- Social -->
				<div class="grid grid-cols-2 gap-3">
					<UButton
						variant="outline"
						color="neutral"
						type="button"
						icon="i-simple-icons-github"
						@click="onSocialLogin('github')"
					>
						GitHub
					</UButton>
					<UButton
						variant="outline"
						color="neutral"
						type="button"
						icon="i-logos-google-icon"
						@click="onSocialLogin('google')"
					>
						Google
					</UButton>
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
					<UAlert
						v-if="formError"
						color="error"
						variant="subtle"
						icon="i-lucide-circle-alert"
						:description="formError"
					/>

					<!-- Email -->
					<UFormField name="email" label="Email" required>
						<UInput
							v-model="state.email"
							type="email"
							autocomplete="email"
							placeholder="you@example.com"
							class="w-full"
							autofocus
						/>
					</UFormField>

					<!-- Password -->
					<UFormField name="password" label="Password" required>
						<template #hint>
							<NuxtLink
								to="/auth/forgot-password"
								class="text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
							>
								Forgot password?
							</NuxtLink>
						</template>

						<UInput
							v-model="state.password"
							:type="showPassword ? 'text' : 'password'"
							autocomplete="current-password"
							placeholder="Enter your password"
							class="w-full"
						>
							<template #trailing>
								<UButton
									type="button"
									variant="link"
									color="neutral"
									size="sm"
									:icon="
										showPassword
											? 'i-lucide-eye-off'
											: 'i-lucide-eye'
									"
									:aria-label="
										showPassword
											? 'Hide password'
											: 'Show password'
									"
									@click="showPassword = !showPassword"
								/>
							</template>
						</UInput>
					</UFormField>

					<!-- Remember me -->
					<UCheckbox
						v-model="state.remember"
						label="Keep me logged in on this device"
					/>

					<!-- Submit -->
					<UButton type="submit" block :loading="loading">
						{{ loading ? "Logging in…" : "Log in" }}
					</UButton>
				</UForm>

				<p class="text-center text-xs text-muted-foreground">
					By logging in, you agree to the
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
