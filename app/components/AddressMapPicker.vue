<script setup lang="ts">
import type * as Leaflet from "leaflet";
import "leaflet/dist/leaflet.css";

const props = withDefaults(
	defineProps<{
		point?: { lat: number; lng: number } | null;
		readonly?: boolean;
		heightClass?: string;
	}>(),
	{ point: null, readonly: false, heightClass: "h-64" },
);

const emit = defineEmits<{ select: [point: { lat: number; lng: number }] }>();

const mapEl = ref<HTMLElement | null>(null);
const selected = ref<{ lat: number; lng: number } | null>(props.point ?? null);

// Cairo default
const DEFAULT_CENTER: [number, number] = [30.0444, 31.2357];

let map: Leaflet.Map | null = null;
let marker: Leaflet.Marker | null = null;
let L: typeof Leaflet | null = null;

const pinIcon = () =>
	L!.divIcon({
		className: "menow-pin",
		html: `<div style="width:28px;height:28px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);background:var(--primary);border:3px solid var(--background);box-shadow:0 2px 8px rgb(0 0 0 / .3)"></div>`,
		iconSize: [28, 28],
		iconAnchor: [14, 26],
	});

function placeMarker(lat: number, lng: number) {
	if (!map || !L) return;
	selected.value = { lat, lng };
	if (marker) marker.setLatLng([lat, lng]);
	else {
		marker = L.marker([lat, lng], {
			icon: pinIcon(),
			draggable: !props.readonly,
		}).addTo(map);
		marker.on("dragend", () => {
			const p = marker!.getLatLng();
			selected.value = { lat: p.lat, lng: p.lng };
			emit("select", selected.value);
		});
	}
	if (!props.readonly) emit("select", { lat, lng });
}

onMounted(async () => {
	L = await import("leaflet");
	if (!mapEl.value) return;

	const center: [number, number] = props.point ? [props.point.lat, props.point.lng] : DEFAULT_CENTER;
	map = L.map(mapEl.value, { scrollWheelZoom: false }).setView(center, props.point ? 15 : 11);
	L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
		maxZoom: 19,
		attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
	}).addTo(map);

	if (props.point) placeMarker(props.point.lat, props.point.lng);
	if (!props.readonly) {
		map.on("click", (e: Leaflet.LeafletMouseEvent) => placeMarker(e.latlng.lat, e.latlng.lng));
	}
});

onBeforeUnmount(() => {
	map?.remove();
	map = null;
	marker = null;
});

defineExpose({
	centerOn(point: { lat: number; lng: number } | null) {
		if (!map || !point) return;
		map.setView([point.lat, point.lng], 15);
		placeMarker(point.lat, point.lng);
	},
});
</script>

<template>
	<div class="overflow-hidden rounded-xl border border-border">
		<div ref="mapEl" class="w-full bg-muted" :class="heightClass" />
		<div v-if="!readonly" class="flex items-center justify-between border-t border-border bg-card px-3 py-2 text-xs">
			<span class="text-muted-foreground">
				{{ selected ? `📍 ${selected.lat.toFixed(5)}, ${selected.lng.toFixed(5)}` : "Click the map to drop a pin" }}
			</span>
			<span v-if="selected" class="font-medium text-primary">Pin placed</span>
		</div>
	</div>
</template>
