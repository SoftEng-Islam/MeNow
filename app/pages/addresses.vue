<script setup lang="ts">
import { MapPinIcon, PencilIcon, PlusIcon, StarIcon, Trash2Icon } from "lucide-vue-next";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import {
	AlertDialog,
	AlertDialogAction,
	AlertDialogCancel,
	AlertDialogContent,
	AlertDialogDescription,
	AlertDialogFooter,
	AlertDialogHeader,
	AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";

useSeoMeta({ title: "Addresses — MeNow" });

interface Address {
	id: string;
	label: string;
	name: string;
	phone: string;
	line1: string;
	line2?: string;
	city: string;
	governorate: string;
	country: string;
	lat?: number;
	lng?: number;
	isDefault: boolean;
}

const addresses = ref<Address[]>([
	{
		id: "a1",
		label: "Home",
		name: "Ahmed Hassan",
		phone: "+20 100 234 5678",
		line1: "12 Ahmed Orabi St, Apt 4B",
		city: "Zamalek",
		governorate: "Cairo",
		country: "Egypt",
		lat: 30.0444,
		lng: 31.2357,
		isDefault: true,
	},
	{
		id: "a2",
		label: "Work",
		name: "Ahmed Hassan",
		phone: "+20 100 234 5678",
		line1: "Touristic Zone, Building C, Office 210",
		city: "New Cairo",
		governorate: "Cairo",
		country: "Egypt",
		isDefault: false,
	},
	{
		id: "a3",
		label: "Parents",
		name: "Samira Hassan",
		phone: "+20 111 987 6543",
		line1: "45 Tahrir Square",
		city: "Alexandria",
		governorate: "Alexandria",
		country: "Egypt",
		isDefault: false,
	},
]);

const emptyForm = () => ({
	label: "Home",
	name: "",
	phone: "",
	line1: "",
	line2: "",
	city: "",
	governorate: "",
	country: "Egypt",
	lat: undefined,
	lng: undefined,
	isDefault: false,
});

const dialogOpen = ref(false);
const editingId = ref<string | null>(null);
const form = reactive(emptyForm());
const deleteTarget = ref<Address | null>(null);
const toast = useToast();

const sortedAddresses = computed(() =>
	[...addresses.value].sort((a, b) => Number(b.isDefault) - Number(a.isDefault)),
);

const showMap = ref(false);
const mapPicker = ref<{ centerOn: (p: { lat: number; lng: number } | null) => void } | null>(null);

function onMapSelect(p: { lat: number; lng: number }) {
	form.lat = p.lat;
	form.lng = p.lng;
}

function toggleMap() {
	showMap.value = !showMap.value;
	if (showMap.value && form.lat != null && form.lng != null) {
		nextTick(() => mapPicker.value?.centerOn({ lat: form.lat!, lng: form.lng! }));
	}
}

function openAdd() {
	editingId.value = null;
	Object.assign(form, emptyForm());
	showMap.value = false;
	dialogOpen.value = true;
}

function openEdit(a: Address) {
	editingId.value = a.id;
	Object.assign(form, {
		label: a.label,
		name: a.name,
		phone: a.phone,
		line1: a.line1,
		line2: a.line2 ?? "",
		city: a.city,
		governorate: a.governorate,
		country: a.country,
		lat: a.lat,
		lng: a.lng,
		isDefault: a.isDefault,
	});
	showMap.value = false;
	dialogOpen.value = true;
	if (a.lat != null && a.lng != null) {
		nextTick(() => {
			showMap.value = true;
			mapPicker.value?.centerOn({ lat: a.lat!, lng: a.lng! });
		});
	}
}

function save() {
	if (!form.name || !form.line1 || !form.city) {
		toast.add({ title: "Missing details", description: "Name, address and city are required.", color: "error" });
		return;
	}
	if (form.isDefault) addresses.value.forEach(a => (a.isDefault = false));
	if (editingId.value) {
		const idx = addresses.value.findIndex(a => a.id === editingId.value);
		if (idx > -1) addresses.value[idx] = { ...addresses.value[idx]!, id: editingId.value, ...form };
	} else {
		addresses.value.push({ id: `a${Date.now()}`, ...form });
	}
	dialogOpen.value = false;
	toast.add({ title: editingId.value ? "Address updated" : "Address added", color: "success" });
}

function setDefault(a: Address) {
	addresses.value.forEach(x => (x.isDefault = x.id === a.id));
	toast.add({ title: `${a.label} set as default` });
}

function confirmDelete() {
	if (deleteTarget.value) {
		addresses.value = addresses.value.filter(a => a.id !== deleteTarget.value!.id);
		toast.add({ title: "Address removed" });
	}
	deleteTarget.value = null;
}
</script>

<template>
	<div class="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:py-12">
		<div class="flex flex-wrap items-center justify-between gap-3">
			<div>
				<h1 class="font-heading text-2xl font-bold sm:text-3xl">Addresses</h1>
				<p class="mt-1 text-sm text-muted-foreground">
					{{ addresses.length }} saved address{{ addresses.length === 1 ? "" : "es" }}
				</p>
			</div>
			<Button class="rounded-full" @click="openAdd">
				<PlusIcon class="mr-1.5 h-4 w-4" /> Add new address
			</Button>
		</div>

		<div class="mt-6 grid gap-8 lg:grid-cols-[224px_1fr]">
			<AccountSidebar />

			<div class="min-w-0">
				<div v-if="addresses.length" class="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
					<Card
						v-for="a in sortedAddresses"
						:key="a.id"
						class="relative transition-colors"
						:class="a.isDefault ? 'border-primary/50 bg-primary/5 sm:col-span-2 xl:col-span-3' : ''"
					>
						<CardContent :class="a.isDefault ? 'p-6' : 'p-5'">
							<div class="flex items-start justify-between gap-2">
								<div class="flex items-center gap-2">
									<MapPinIcon class="text-primary" :class="a.isDefault ? 'h-5 w-5' : 'h-4 w-4'" />
									<span class="font-bold" :class="a.isDefault ? 'text-base' : 'text-sm'">{{ a.label }}</span>
									<Badge v-if="a.isDefault" variant="secondary" class="gap-1 text-[10px]">
										<StarIcon class="h-3 w-3 text-primary" /> Default
									</Badge>
									<Badge v-if="a.lat != null" variant="outline" class="gap-1 text-[10px]">
										<MapPinIcon class="h-3 w-3" /> Custom pin
									</Badge>
								</div>
								<div class="flex gap-1">
									<button
										type="button"
										class="rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
										aria-label="Edit address"
										@click="openEdit(a)"
									>
										<PencilIcon class="h-3.5 w-3.5" />
									</button>
									<button
										type="button"
										class="rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
										aria-label="Delete address"
										@click="deleteTarget = a"
									>
										<Trash2Icon class="h-3.5 w-3.5" />
									</button>
								</div>
							</div>
							<p class="mt-3 font-medium" :class="a.isDefault ? 'text-base' : 'text-sm'">{{ a.name }}</p>
							<p class="text-xs text-muted-foreground">{{ a.phone }}</p>
							<p class="mt-2 text-foreground/80" :class="a.isDefault ? 'text-base' : 'text-sm'">
								{{ a.line1 }}<template v-if="a.line2">, {{ a.line2 }}</template>
							</p>
							<p class="text-foreground/80" :class="a.isDefault ? 'text-base' : 'text-sm'">{{ a.city }}, {{ a.governorate }}</p>
							<p class="text-muted-foreground" :class="a.isDefault ? 'text-sm' : 'text-xs'">{{ a.country }}</p>
							<ClientOnly>
								<AddressMapPicker
									v-if="a.isDefault && a.lat != null && a.lng != null"
									:point="{ lat: a.lat, lng: a.lng }"
									readonly
									height-class="h-44"
									class="mt-4"
								/>
							</ClientOnly>
							<Button
								v-if="!a.isDefault"
								variant="outline"
								size="sm"
								class="mt-4 w-full rounded-full"
								@click="setDefault(a)"
							>
								Set as default
							</Button>
						</CardContent>
					</Card>
				</div>

				<!-- empty state -->
				<div
					v-else
					class="flex flex-col items-center gap-3 rounded-3xl border border-dashed border-border bg-card/50 px-6 py-16 text-center"
				>
					<MapPinIcon class="h-10 w-10 text-muted-foreground/50" />
					<p class="font-medium">No saved addresses</p>
					<p class="max-w-sm text-sm text-muted-foreground">
						Add a delivery address to check out faster.
					</p>
					<Button class="rounded-full" @click="openAdd">
						<PlusIcon class="mr-1.5 h-4 w-4" /> Add address
					</Button>
				</div>
			</div>
		</div>

		<!-- add / edit dialog -->
		<Dialog v-model:open="dialogOpen">
			<DialogContent class="max-w-lg">
				<DialogHeader>
					<DialogTitle>{{ editingId ? "Edit address" : "Add new address" }}</DialogTitle>
					<DialogDescription>Used for delivery at checkout.</DialogDescription>
				</DialogHeader>
				<form class="grid gap-4 sm:grid-cols-2" @submit.prevent="save">
					<div class="space-y-1.5">
						<Label for="ad-label">Label</Label>
						<Input id="ad-label" v-model="form.label" placeholder="Home, Work…" />
					</div>
					<div class="space-y-1.5">
						<Label for="ad-name">Full name *</Label>
						<Input id="ad-name" v-model="form.name" placeholder="Recipient name" />
					</div>
					<div class="space-y-1.5 sm:col-span-2">
						<Label for="ad-line1">Street address *</Label>
						<Input id="ad-line1" v-model="form.line1" placeholder="Street, building, apartment" />
					</div>
					<div class="space-y-1.5 sm:col-span-2">
						<Label for="ad-line2">Apartment, suite, etc. (optional)</Label>
						<Input id="ad-line2" v-model="form.line2" />
					</div>
					<div class="space-y-1.5">
						<Label for="ad-city">City *</Label>
						<Input id="ad-city" v-model="form.city" />
					</div>
					<div class="space-y-1.5">
						<Label for="ad-gov">Governorate</Label>
						<Input id="ad-gov" v-model="form.governorate" />
					</div>
					<div class="space-y-1.5">
						<Label for="ad-phone">Phone</Label>
						<Input id="ad-phone" v-model="form.phone" placeholder="+20 …" />
					</div>
					<div class="space-y-1.5">
						<Label for="ad-country">Country</Label>
						<Input id="ad-country" v-model="form.country" />
					</div>
					<div class="space-y-1.5 sm:col-span-2">
						<Button
							type="button"
							variant="outline"
							class="w-full rounded-full"
							@click="toggleMap"
						>
							<MapPinIcon class="mr-1.5 h-4 w-4" />
							{{ showMap ? "Hide map" : "Pick location on map" }}
						</Button>
						<ClientOnly>
							<div v-if="showMap" class="mt-2">
								<AddressMapPicker ref="mapPicker" @select="onMapSelect" />
								<p v-if="form.lat != null" class="mt-1.5 text-xs text-muted-foreground">
									Custom pin: {{ form.lat.toFixed(5) }}, {{ form.lng!.toFixed(5) }} — drag the pin or click the map to adjust.
								</p>
							</div>
						</ClientOnly>
					</div>
					<label class="flex items-center gap-2.5 text-sm sm:col-span-2">
						<Checkbox v-model="form.isDefault" />
						Set as default delivery address
					</label>
					<DialogFooter class="sm:col-span-2">
						<Button type="button" variant="outline" class="rounded-full" @click="dialogOpen = false">
							Cancel
						</Button>
						<Button type="submit" class="rounded-full">Save address</Button>
					</DialogFooter>
				</form>
			</DialogContent>
		</Dialog>

		<!-- delete confirm -->
		<AlertDialog :open="!!deleteTarget" @update:open="deleteTarget = null">
			<AlertDialogContent>
				<AlertDialogHeader>
					<AlertDialogTitle>Delete this address?</AlertDialogTitle>
					<AlertDialogDescription>
						{{ deleteTarget?.label }} — {{ deleteTarget?.line1 }} will be removed from your account.
					</AlertDialogDescription>
				</AlertDialogHeader>
				<AlertDialogFooter>
					<AlertDialogCancel class="rounded-full">Cancel</AlertDialogCancel>
					<AlertDialogAction class="rounded-full bg-destructive text-destructive-foreground hover:bg-destructive/90" @click="confirmDelete">
						Delete
					</AlertDialogAction>
				</AlertDialogFooter>
			</AlertDialogContent>
		</AlertDialog>
	</div>
</template>
