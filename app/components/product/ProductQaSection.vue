<script setup lang="ts">
import { MessageCircleQuestionIcon, ThumbsUpIcon, SearchIcon, SendIcon } from "lucide-vue-next";
import { qaFor, type ProductQA, type Shoe } from "~/lib/shoes";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const props = defineProps<{ shoe: Shoe }>();

const notifications = useNotificationsStore();

const questions = ref<ProductQA[]>(qaFor(props.shoe.id));
const search = ref("");
const votes = ref<Record<string, number>>({});
const composerOpen = ref(false);
const draft = reactive({ question: "" });

const filtered = computed(() => {
	const q = search.value.trim().toLowerCase();
	const list = questions.value.filter(item =>
		!q || item.question.toLowerCase().includes(q) || (item.answer ?? "").toLowerCase().includes(q),
	);
	return [...list].sort((a, b) => (votes.value[b.id] ?? b.votes) - (votes.value[a.id] ?? a.votes));
});

function upvote(q: ProductQA) {
	votes.value = { ...votes.value, [q.id]: (votes.value[q.id] ?? q.votes) + 1 };
}

function ask() {
	const text = draft.question.trim();
	if (!text) return;
	questions.value.unshift({
		id: `qa-${Date.now()}`,
		productId: props.shoe.id,
		question: text,
		author: "You",
		votes: 0,
		time: "Just now",
	});
	draft.question = "";
	composerOpen.value = false;
	notifications.push({
		title: "Question posted",
		body: "We'll notify you when it's answered.",
		href: "#qa",
	});
}
</script>

<template>
	<section id="qa" class="space-y-4">
		<div class="flex flex-wrap items-end justify-between gap-3">
			<div>
				<p class="text-xs font-semibold uppercase tracking-widest text-primary">Q&amp;A</p>
				<h2 class="mt-1 font-heading text-xl font-bold tracking-tight sm:text-2xl">
					Questions & answers
				</h2>
			</div>
			<Button class="h-10 rounded-full" @click="composerOpen = !composerOpen">
				<MessageCircleQuestionIcon class="mr-1.5 h-4 w-4" /> Ask a question
			</Button>
		</div>

		<!-- search -->
		<div class="relative max-w-md">
			<SearchIcon class="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
			<Input v-model="search" placeholder="Search questions…" class="h-10 rounded-full pl-9" />
		</div>

		<!-- composer -->
		<div
			v-if="composerOpen"
			class="flex gap-2 rounded-2xl border border-border bg-card p-3"
		>
			<Input
				v-model="draft.question"
				placeholder="e.g. Do these work for wide feet?"
				class="h-10 flex-1 rounded-full"
				@keydown.enter="ask"
			/>
			<Button size="icon" class="h-10 w-10 shrink-0 rounded-full" aria-label="Send" @click="ask">
				<SendIcon class="h-4 w-4" />
			</Button>
		</div>

		<!-- list -->
		<ul v-auto-animate class="space-y-3">
			<li
				v-for="q in filtered"
				:key="q.id"
				class="rounded-2xl border border-border bg-card p-4"
			>
				<p class="text-sm font-semibold">{{ q.question }}</p>
				<div v-if="q.answer" class="mt-2 rounded-xl bg-secondary/50 p-3">
					<p class="text-xs font-semibold text-primary">{{ q.author === "MeNow Support" ? "MeNow Support" : "Answer" }}</p>
					<p class="mt-0.5 text-sm text-muted-foreground">{{ q.answer }}</p>
				</div>
				<p v-else class="mt-2 text-xs italic text-muted-foreground">No answers yet — be the first.</p>
				<div class="mt-2 flex items-center gap-3 text-xs text-muted-foreground">
					<button
						type="button"
						class="inline-flex items-center gap-1 rounded-full border border-border px-2 py-0.5 transition-colors hover:border-primary/40 hover:text-foreground"
						@click="upvote(q)"
					>
						<ThumbsUpIcon class="h-3 w-3" /> {{ votes[q.id] ?? q.votes }}
					</button>
					<span>{{ q.time }}</span>
				</div>
			</li>
		</ul>
		<p v-if="filtered.length === 0" class="py-6 text-center text-sm text-muted-foreground">
			No questions match your search.
		</p>
	</section>
</template>
