<script setup lang="ts">
import { LockIcon } from "lucide-vue-next";
</script>

<template>
        <div class="flex min-h-screen flex-col bg-background text-foreground">
                <CheckoutHeaderBar />
                <main class="flex-1">
                        <slot />
                </main>
                <footer class="mt-10 border-t border-border bg-secondary/40">
                        <div class="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-6 text-xs text-muted-foreground sm:flex-row sm:px-6">
                                <p class="flex items-center gap-1.5">
                                        <LockIcon class="h-3.5 w-3.5 text-chart-3" />
                                        Secure checkout · MeNow
                                </p>
                                <nav aria-label="Checkout footer" class="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
                                        <NuxtLink to="/orders" class="transition-colors hover:text-foreground">Orders</NuxtLink>
                                        <NuxtLink to="/orders?tab=returns" class="transition-colors hover:text-foreground">Returns</NuxtLink>
                                        <NuxtLink to="/profile" class="transition-colors hover:text-foreground">Profile</NuxtLink>
                                        <NuxtLink to="/settings" class="transition-colors hover:text-foreground">Settings</NuxtLink>
                                        <NuxtLink to="/privacy" class="transition-colors hover:text-foreground">Privacy</NuxtLink>
                                        <NuxtLink to="/terms" class="transition-colors hover:text-foreground">Terms</NuxtLink>
                                </nav>
                        </div>
                </footer>
        </div>
</template>
