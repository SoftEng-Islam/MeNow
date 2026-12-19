<script setup lang="ts">
import { BellIcon, CheckCheckIcon } from "lucide-vue-next";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
	Popover,
	PopoverContent,
	PopoverTrigger,
} from "@/components/ui/popover";

const store = useNotificationsStore();
const open = ref(false);

async function handleClick(n: { id: string; href: string }) {
	store.markRead(n.id);
	open.value = false;
	await navigateTo(n.href);
}
</script>

<template>
	<Popover v-model:open="open">
		<PopoverTrigger as-child>
			<Button
				variant="ghost"
				size="icon"
				class="relative rounded-full"
				aria-label="Notifications"
			>
				<BellIcon class="h-5 w-5" />
				<Badge
					v-if="store.unreadCount > 0"
					class="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[10px]"
				>
					{{ store.unreadCount }}
				</Badge>
			</Button>
		</PopoverTrigger>
		<PopoverContent align="end" class="w-80 p-0">
			<div class="flex items-center justify-between border-b border-border px-4 py-3">
				<p class="text-sm font-semibold">Notifications</p>
				<Button
					variant="ghost"
					size="sm"
					class="h-7 gap-1 text-xs text-muted-foreground"
					:disabled="store.unreadCount === 0"
					@click="store.markAllRead()"
				>
					<CheckCheckIcon class="h-3.5 w-3.5" /> Mark all read
				</Button>
			</div>
			<div v-auto-animate class="max-h-80 overflow-y-auto p-1.5">
				<button
					v-for="n in store.items"
					:key="n.id"
					class="flex w-full items-start gap-3 rounded-lg px-3 py-2.5 text-left hover:bg-accent"
					:class="{ 'opacity-60': n.read }"
					@click="handleClick(n)"
				>
					<span
						class="mt-1.5 h-2 w-2 shrink-0 rounded-full"
						:class="n.read ? 'bg-border' : 'bg-primary'"
					/>
					<span class="min-w-0 flex-1">
						<span class="block text-sm font-medium">{{ n.title }}</span>
						<span class="block truncate text-xs text-muted-foreground">
							{{ n.body }}
						</span>
						<span class="mt-0.5 block text-[11px] text-muted-foreground/70">
							{{ n.time }}
						</span>
					</span>
				</button>
				<p
					v-if="store.items.length === 0"
					class="px-3 py-6 text-center text-sm text-muted-foreground"
				>
					You're all caught up.
				</p>
			</div>
		</PopoverContent>
	</Popover>
</template>
