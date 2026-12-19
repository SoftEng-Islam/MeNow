<script setup lang="ts">
import { MailIcon, CheckCircle2Icon, SendIcon } from "lucide-vue-next";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const email = ref("");
const state = ref<"idle" | "error" | "done">("idle");
const errorMsg = ref("");

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function subscribe() {
	const value = email.value.trim();
	if (!emailRe.test(value)) {
		state.value = "error";
		errorMsg.value = "Enter a valid email to get early access to drops.";
		return;
	}
	state.value = "done";
}
</script>

<template>
	<section class="border-b border-border py-14">
		<div class="mx-auto max-w-7xl px-4 sm:px-6">
			<div
				class="relative overflow-hidden rounded-[2rem] border border-border px-6 py-12 text-center sm:px-12"
				style="background: color-mix(in oklch, var(--primary) 10%, var(--card))"
			>
				<div
					class="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary/15 blur-3xl"
					aria-hidden="true"
				/>
				<div class="relative mx-auto max-w-xl">
					<span
						class="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/15 text-primary"
					>
						<MailIcon class="h-5 w-5" />
					</span>
					<h2 class="mt-4 font-heading text-2xl font-bold tracking-tight sm:text-3xl">
						Get first dibs on drops
					</h2>
					<p class="mt-2 text-sm text-muted-foreground">
						Early access to flash sales, restock alerts and sizing tips.
						Unsubscribe anytime.
					</p>

					<div v-if="state !== 'done'" class="mt-6">
						<form
							class="mx-auto flex max-w-md flex-col gap-2 sm:flex-row"
							@submit.prevent="subscribe"
						>
							<Input
								v-model="email"
								type="email"
								placeholder="you@example.com"
								class="h-11 flex-1 rounded-full border-border bg-card"
								:aria-invalid="state === 'error'"
							/>
							<Button type="submit" class="h-11 gap-2 rounded-full px-6" size="lg">
								<SendIcon class="h-4 w-4" /> Notify me
							</Button>
						</form>
						<p v-if="state === 'error'" class="mt-2 text-xs font-medium text-destructive">
							{{ errorMsg }}
						</p>
					</div>

					<div
						v-else
						class="mx-auto mt-6 flex max-w-md items-center justify-center gap-2 rounded-2xl border border-chart-3/30 bg-chart-3/10 px-5 py-4"
					>
						<CheckCircle2Icon class="h-5 w-5 text-chart-3" />
						<p class="text-sm font-medium">
							You're on the list — watch your inbox for the next drop.
						</p>
					</div>
				</div>
			</div>
		</div>
	</section>
</template>
