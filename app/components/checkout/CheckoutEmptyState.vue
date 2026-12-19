<script setup lang="ts">
import { ArrowRightIcon, HomeIcon, ShoppingBagIcon } from "lucide-vue-next";
import { Button } from "@/components/ui/button";
</script>

<template>
        <div class="mx-auto flex max-w-lg flex-col items-center gap-4 rounded-3xl border border-dashed border-border bg-card/60 px-6 py-16 text-center sm:py-20">
                <div class="grid size-16 place-content-center rounded-full bg-primary/10">
                        <ShoppingBagIcon class="h-7 w-7 text-primary" />
                </div>
                <h1 class="font-heading text-2xl font-bold">Your bag is empty</h1>
                <p class="max-w-sm text-sm text-muted-foreground">
                        There’s nothing to check out yet. Find your sole mate and come back — your cart is saved on this device.
                </p>
                <div class="mt-2 flex flex-col gap-2 sm:flex-row">
                        <Button class="h-11 rounded-full px-6" as-child>
                                <NuxtLink to="/">
                                        <HomeIcon class="mr-2 h-4 w-4" /> Back to home
                                </NuxtLink>
                        </Button>
                        <Button variant="outline" class="h-11 rounded-full px-6" as-child>
                                <NuxtLink to="/products">
                                        Browse footwear <ArrowRightIcon class="ml-2 h-4 w-4" />
                                </NuxtLink>
                        </Button>
                </div>
                <p class="mt-1 text-[11px] text-muted-foreground">
                        Already placed an order?
                        <NuxtLink to="/orders" class="text-primary hover:underline">Track it here</NuxtLink>
                </p>
        </div>
</template>
