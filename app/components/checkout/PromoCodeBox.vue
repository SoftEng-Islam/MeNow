<script setup lang="ts">
import { CheckIcon, SparklesIcon, TagIcon, XIcon } from "lucide-vue-next";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

const checkout = useCheckoutStore();

const code = ref("");
const feedback = ref<{ type: "success" | "error"; message: string } | null>(null);

function apply(raw?: string) {
        const result = checkout.applyPromo(raw ?? code.value);
        feedback.value = { type: result.ok ? "success" : "error", message: result.message };
        if (result.ok) code.value = "";
}

function remove() {
        checkout.removePromo();
        feedback.value = null;
}

function useSuggested() {
        const promo = checkout.suggestedPromo;
        if (promo) apply(promo.code);
}
</script>

<template>
        <section aria-labelledby="promo-code-heading" class="rounded-2xl border border-border bg-card p-4 sm:p-5">
                <div class="flex flex-wrap items-center justify-between gap-2">
                        <h2 id="promo-code-heading" class="flex items-center gap-2 font-heading text-base font-bold">
                                <TagIcon class="h-4 w-4 text-primary" />
                                Promo code
                        </h2>
                        <Badge v-if="checkout.appliedPromo" variant="secondary" class="gap-1 rounded-full bg-chart-3/15 px-2.5 py-0.5 text-chart-3">
                                <CheckIcon class="h-3 w-3" /> Applied
                        </Badge>
                </div>

                <div v-auto-animate class="mt-3">
                        <div
                                v-if="checkout.appliedPromo"
                                class="flex items-center justify-between gap-3 rounded-xl bg-primary/10 px-4 py-3"
                        >
                                <div class="min-w-0">
                                        <p class="text-sm font-semibold text-primary">{{ checkout.appliedPromo.code }}</p>
                                        <p class="truncate text-xs text-muted-foreground">{{ checkout.appliedPromo.label }}</p>
                                </div>
                                <Button
                                        variant="ghost"
                                        size="icon"
                                        class="h-8 w-8 shrink-0 rounded-full text-muted-foreground hover:text-destructive"
                                        aria-label="Remove promo code"
                                        @click="remove"
                                >
                                        <XIcon class="h-4 w-4" />
                                </Button>
                        </div>

                        <form v-else class="flex gap-2" @submit.prevent="apply()">
                                <Input
                                        v-model="code"
                                        placeholder="Enter a promo code"
                                        autocomplete="off"
                                        spellcheck="false"
                                        class="h-10 flex-1 rounded-full uppercase placeholder:normal-case"
                                        :aria-invalid="feedback?.type === 'error'"
                                        aria-label="Promo code"
                                />
                                <Button type="submit" variant="outline" class="h-10 rounded-full px-5">Apply</Button>
                        </form>
                </div>

                <div v-auto-animate class="mt-2">
                        <p
                                v-if="feedback"
                                :class="['text-xs', feedback.type === 'success' ? 'text-chart-3' : 'text-destructive']"
                                role="status"
                        >
                                {{ feedback.message }}
                        </p>
                </div>

                <div v-if="checkout.suggestedPromo" class="mt-3 flex flex-wrap items-center gap-2">
                        <button
                                type="button"
                                class="inline-flex items-center gap-1.5 rounded-full border border-dashed border-primary/40 bg-primary/5 px-3 py-1.5 text-xs font-medium text-primary transition-colors hover:bg-primary/10"
                                @click="useSuggested"
                        >
                                <SparklesIcon class="h-3.5 w-3.5" />
                                {{ checkout.suggestedPromo.code }} — {{ checkout.suggestedPromo.label }}
                        </button>
                        <span class="text-[11px] text-muted-foreground">Tap to apply</span>
                </div>
        </section>
</template>
