<script setup lang="ts">
import {
	CheckCircle2Icon,
	MessageSquareTextIcon,
	PaperclipIcon,
	SendIcon,
} from "lucide-vue-next";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import {
	Sheet,
	SheetContent,
	SheetDescription,
	SheetHeader,
	SheetTitle,
} from "@/components/ui/sheet";
import type { Seller } from "~/lib/sellers";

const props = defineProps<{ seller: Seller }>();
const open = defineModel<boolean>("open", { default: false });

const notifications = useNotificationsStore();
const toast = useToast();

const topic = ref("");
const message = ref("");
const orderReference = ref("");
const attempted = ref(false);

const topics = [
	{ value: "order", label: "Order question" },
	{ value: "size", label: "Size help" },
	{ value: "wholesale", label: "Wholesale / bulk" },
	{ value: "return", label: "Return inquiry" },
];

const topicLabel = computed(() => topics.find(item => item.value === topic.value)?.label ?? "Store question");

const errors = computed(() => ({
	topic: topic.value ? "" : "Choose a topic so the store can route your message.",
	message: message.value.trim().length >= 10
		? ""
		: "Add at least 10 characters so the seller has enough detail to help.",
}));

const isValid = computed(() => !errors.value.topic && !errors.value.message);

watch(open, (value) => {
	if (value) attempted.value = false;
});

function resetForm() {
	topic.value = "";
	message.value = "";
	orderReference.value = "";
	attempted.value = false;
}

function submit() {
	attempted.value = true;
	if (!isValid.value) return;

	notifications.push({
		title: "Message sent",
		body: `${topicLabel.value} sent to ${props.seller.name}. They usually reply ${props.seller.responseTime}.`,
		href: "/orders",
	});
	toast.add({
		title: "Message sent",
		description: `${props.seller.name} will reply ${props.seller.responseTime}.`,
	});

	open.value = false;
	resetForm();
}
</script>

<template>
	<Sheet v-model:open="open">
		<SheetContent side="right" class="w-full overflow-y-auto sm:max-w-md">
			<SheetHeader>
				<SheetTitle class="flex items-center gap-2">
					<MessageSquareTextIcon class="h-5 w-5 text-primary" /> Contact {{ seller.name }}
				</SheetTitle>
				<SheetDescription>
					Ask about sizing, an order, wholesale, or a return. Typical reply time is {{ seller.responseTime }}.
				</SheetDescription>
			</SheetHeader>

			<form class="mt-6 space-y-5" @submit.prevent="submit">
				<div>
					<Label for="contact-topic">Topic</Label>
					<Select v-model="topic">
						<SelectTrigger id="contact-topic" class="mt-1.5 h-10 rounded-xl">
							<SelectValue placeholder="Choose a topic" />
						</SelectTrigger>
						<SelectContent>
							<SelectItem v-for="item in topics" :key="item.value" :value="item.value">
								{{ item.label }}
							</SelectItem>
						</SelectContent>
					</Select>
					<div v-auto-animate>
						<p v-if="attempted && errors.topic" class="mt-1.5 text-xs font-medium text-destructive">
							{{ errors.topic }}
						</p>
					</div>
				</div>

				<div>
					<Label for="contact-order">Order number <span class="font-normal text-muted-foreground">(optional)</span></Label>
					<Input
						id="contact-order"
						v-model="orderReference"
						placeholder="e.g. MEN-68887"
						class="mt-1.5 h-10 rounded-xl"
					/>
				</div>

				<div>
					<Label for="contact-message">Message</Label>
					<Textarea
						id="contact-message"
						v-model="message"
						rows="5"
						placeholder="Tell the seller what you need — include your size, colourway, or order details where relevant."
						class="mt-1.5 rounded-xl"
					/>
					<div v-auto-animate class="mt-1.5 flex items-start justify-between gap-3">
						<p v-if="attempted && errors.message" class="text-xs font-medium text-destructive">
							{{ errors.message }}
						</p>
						<p v-else class="text-xs text-muted-foreground">
							Do not share passwords or full card numbers.
						</p>
						<p class="shrink-0 text-[11px] text-muted-foreground">{{ message.length }}/1000</p>
					</div>
				</div>

				<div>
					<Label>Attachment <span class="font-normal text-muted-foreground">(optional)</span></Label>
					<div class="mt-1.5 flex items-center gap-3 rounded-xl border border-dashed border-border bg-secondary/40 px-4 py-3">
						<span class="flex h-9 w-9 items-center justify-center rounded-full bg-card text-muted-foreground">
							<PaperclipIcon class="h-4 w-4" />
						</span>
						<div>
							<p class="text-sm font-medium">Attach a photo</p>
							<p class="text-xs text-muted-foreground">Upload placeholder — JPG or PNG, up to 5 MB.</p>
						</div>
					</div>
				</div>

				<div class="rounded-xl border border-primary/20 bg-primary/5 p-3 text-xs text-muted-foreground">
					<p class="flex items-center gap-1.5 font-semibold text-foreground">
						<CheckCircle2Icon class="h-3.5 w-3.5 text-primary" /> Sent through MeNow
					</p>
					<p class="mt-1">
						Your message is attached to this store conversation. Seller replies appear in your notifications.
					</p>
				</div>

				<div class="flex gap-2 pt-1">
					<Button type="button" variant="outline" class="flex-1 rounded-full" @click="open = false">
						Cancel
					</Button>
					<Button type="submit" class="flex-1 rounded-full">
						<SendIcon class="mr-1.5 h-4 w-4" /> Send message
					</Button>
				</div>
			</form>
		</SheetContent>
	</Sheet>
</template>
