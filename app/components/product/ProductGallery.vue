<script setup lang="ts">
import { XIcon, ZoomInIcon, ImagesIcon } from "lucide-vue-next";
import { tintBgClasses, type Colorway, type Shoe } from "~/lib/shoes";

const props = defineProps<{
	shoe: Shoe;
	colorway: Colorway;
}>();

const activeIndex = ref(0);
const lightbox = ref(false);

// All catalog shots for the active colorway (falls back to product gallery)
const gallery = computed(() => {
	const imgs = props.colorway.images?.length
		? props.colorway.images
		: props.shoe.images.length
			? props.shoe.images
			: props.shoe.image
				? [props.shoe.image]
				: [];
	return imgs;
});

const image = computed(() => gallery.value[activeIndex.value]);

// reset to primary shot when the colorway changes
watch(() => props.colorway.code, () => {
	activeIndex.value = 0;
});

function select(i: number) {
	activeIndex.value = i;
}

function close() {
	lightbox.value = false;
}

onMounted(() => window.addEventListener("keydown", onKey));
onUnmounted(() => window.removeEventListener("keydown", onKey));
function onKey(e: KeyboardEvent) {
	if (e.key === "Escape") close();
}
</script>

<template>
	<div class="flex flex-col gap-3 lg:flex-row">
		<!-- thumbnail strip (Noon/Amazon style) -->
		<div
			v-if="gallery.length > 1"
			class="order-2 flex gap-2 overflow-x-auto pb-1 lg:order-1 lg:w-20 lg:flex-col lg:overflow-visible lg:pb-0"
		>
			<button
				v-for="(src, i) in gallery"
				:key="`${colorway.code}-${i}`"
				type="button"
				class="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border-2 bg-card transition-colors sm:h-20 sm:w-20"
				:class="activeIndex === i ? 'border-primary' : 'border-border hover:border-primary/50'"
				:aria-label="`View photo ${i + 1} of ${gallery.length}`"
				@click="select(i)"
			>
				<img :src="src" alt="" class="h-full w-full object-contain p-1" loading="lazy" draggable="false">
			</button>
		</div>

		<!-- main viewer -->
		<div class="order-1 flex-1 lg:order-2">
			<button
				type="button"
				class="group relative block aspect-square w-full cursor-zoom-in overflow-hidden rounded-[1.75rem] border border-border text-left"
				:class="tintBgClasses[shoe.tint]"
				aria-label="Open image preview"
				@click="lightbox = true"
			>
				<img
					v-if="image"
					:key="image"
					:src="image"
					:alt="`${shoe.name} — ${colorway.name}, photo ${activeIndex + 1}`"
					class="h-full w-full object-contain p-10 transition-transform duration-300 group-hover:scale-[1.03] sm:p-14"
					draggable="false"
				>
				<HomeShoeVisual
					v-else
					:tint="shoe.tint"
					:class="['h-1/2 w-1/2', shoe.accent]"
				/>

				<!-- photo counter + zoom hint -->
				<span
					v-if="gallery.length > 1"
					class="absolute left-3 top-3 flex items-center gap-1.5 rounded-full border border-border bg-card/90 px-3 py-1.5 text-xs font-medium text-foreground backdrop-blur"
				>
					<ImagesIcon class="h-3.5 w-3.5" /> {{ activeIndex + 1 }} / {{ gallery.length }}
				</span>
				<span class="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full border border-border bg-card/90 px-3 py-1.5 text-xs font-medium text-foreground opacity-0 backdrop-blur transition-opacity group-hover:opacity-100">
					<ZoomInIcon class="h-3.5 w-3.5" /> Click to zoom
				</span>
			</button>
		</div>

		<!-- lightbox -->
		<Teleport to="body">
			<div
				v-if="lightbox"
				class="fixed inset-0 z-[100] flex items-center justify-center bg-foreground/80 p-4 backdrop-blur-sm"
				role="dialog"
				aria-modal="true"
				aria-label="Product image preview"
				@click.self="close"
			>
				<button
					type="button"
					class="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-card text-foreground shadow-lg"
					aria-label="Close preview"
					@click="close"
				>
					<XIcon class="h-5 w-5" />
				</button>

				<!-- lightbox thumbs -->
				<div
					v-if="gallery.length > 1"
					class="absolute bottom-4 left-1/2 flex max-w-[90vw] -translate-x-1/2 gap-2 overflow-x-auto rounded-2xl bg-card/90 p-2 backdrop-blur"
				>
					<button
						v-for="(src, i) in gallery"
						:key="`lb-${i}`"
						type="button"
						class="h-14 w-14 shrink-0 overflow-hidden rounded-lg border-2 transition-colors"
						:class="activeIndex === i ? 'border-primary' : 'border-transparent opacity-70 hover:opacity-100'"
						@click="select(i)"
					>
						<img :src="src" alt="" class="h-full w-full object-contain" loading="lazy">
					</button>
				</div>

				<img
					v-if="image"
					:key="`lb-main-${image}`"
					:src="image"
					:alt="`${shoe.name} — ${colorway.name}, photo ${activeIndex + 1}`"
					class="max-h-[80vh] max-w-full rounded-2xl object-contain"
				>
				<HomeShoeVisual v-else :tint="shoe.tint" :class="['h-64 w-64', shoe.accent]" />
			</div>
		</Teleport>
	</div>
</template>
