<script setup lang="ts">
import { breakpointsTailwind, useBreakpoints } from "@vueuse/core";
import { ChevronUpIcon, Loader2Icon, LockIcon } from "lucide-vue-next";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { money } from "~/lib/checkout";

const props = withDefaults(
        defineProps<{
                ctaLabel?: string;
                ctaLoading?: boolean;
                ctaDisabled?: boolean;
        }>(),
        { ctaLabel: "Pay now", ctaLoading: false, ctaDisabled: false },
);

const emit = defineEmits<{ cta: [] }>();

const cart = useCartStore();
const summary = useCheckoutStore();

const open = ref(false);
const { greaterOrEqual } = useBreakpoints(breakpointsTailwind);
const isDesktop = greaterOrEqual("lg");

watch(isDesktop, value => {
        if (value) open.value = false;
});

function onCta() {
        open.value = false;
        emit("cta");
}
</script>

<template>
        <div class="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 p-3 shadow-lg backdrop-blur-md lg:hidden">
                <div class="mx-auto flex max-w-7xl items-center gap-3">
                        <button
                                type="button"
                                class="flex min-w-0 items-center gap-2 rounded-full px-2 py-1 text-start transition-colors hover:bg-accent"
                                :aria-label="`View order summary, total ${money(summary.total)}`"
                                @click="open = true"
                        >
                                <span class="min-w-0">
                                        <span class="block text-[11px] text-muted-foreground">Total · {{ cart.count }} {{ cart.count === 1 ? "item" : "items" }}</span>
                                        <span class="block font-heading text-lg font-bold leading-tight">{{ money(summary.total) }}</span>
                                </span>
                                <ChevronUpIcon class="h-4 w-4 shrink-0 text-muted-foreground" />
                        </button>

                        <Button
                                class="ml-auto h-11 shrink-0 rounded-full px-5 text-sm font-semibold"
                                :disabled="props.ctaDisabled || props.ctaLoading"
                                @click="emit('cta')"
                        >
                                <Loader2Icon v-if="props.ctaLoading" class="mr-1.5 h-4 w-4 animate-spin" />
                                <LockIcon v-else class="mr-1.5 h-4 w-4" />
                                {{ props.ctaLoading ? "Processing…" : props.ctaLabel }}
                        </Button>
                </div>
        </div>

        <Sheet v-model:open="open">
                <SheetContent side="bottom" class="max-h-[88vh] overflow-y-auto rounded-t-2xl p-0">
                        <SheetHeader class="px-4 pb-0 pt-4 text-start">
                                <SheetTitle class="font-heading text-lg font-bold">Order summary</SheetTitle>
                                <SheetDescription>Review items, promos and delivery before paying.</SheetDescription>
                        </SheetHeader>
                        <div class="p-4">
                                <OrderSummaryPanel
                                        compact
                                        :cta-label="props.ctaLabel"
                                        :cta-loading="props.ctaLoading"
                                        :cta-disabled="props.ctaDisabled"
                                        @cta="onCta"
                                />
                        </div>
                </SheetContent>
        </Sheet>
</template>
