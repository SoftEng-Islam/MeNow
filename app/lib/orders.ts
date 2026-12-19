import { shoeById } from "~/lib/shoes";

export type OrderStatus
	= | "processing"
		| "shipped"
		| "out-for-delivery"
		| "delivered"
		| "returned"
		| "cancelled";

export interface OrderItem {
	productId: string;
	size: number;
	qty: number;
	price: number;
}

export interface Order {
	id: string;
	placedAt: string; // ISO date
	items: OrderItem[];
	status: OrderStatus;
	total?: number;
	carrier?: string;
	tracking?: string;
	returnReason?: string;
}

export const orders: Order[] = [
	{
		id: "MEN-90412",
		placedAt: "2026-12-14T10:24:00Z",
		status: "out-for-delivery",
		carrier: "Aramex",
		tracking: "ARX-88213-0091",
		items: [
			{ productId: "aero-knit-01", size: 43, qty: 1, price: 129 },
			{ productId: "fresh-kit-12", size: 0, qty: 1, price: 24 },
		],
	},
	{
		id: "MEN-89980",
		placedAt: "2026-12-02T16:05:00Z",
		status: "delivered",
		carrier: "SMSA",
		tracking: "SMS-4471-2280",
		items: [
			{ productId: "cloudcourt-02", size: 42, qty: 1, price: 95 },
			{ productId: "drift-slide-06", size: 44, qty: 1, price: 79 },
		],
	},
	{
		id: "MEN-89112",
		placedAt: "2026-11-20T09:41:00Z",
		status: "shipped",
		carrier: "Aramex",
		tracking: "ARX-87002-4417",
		items: [
			{ productId: "terra-hike-03", size: 45, qty: 1, price: 159 },
		],
	},
	{
		id: "MEN-88455",
		placedAt: "2026-10-28T13:12:00Z",
		status: "returned",
		carrier: "SMSA",
		tracking: "SMS-3901-5566",
		returnReason: "Wrong size — exchanged for EU 44",
		items: [
			{ productId: "metro-oxford-04", size: 41, qty: 1, price: 139 },
		],
	},
];

export const orderTotal = (o: Order) => o.total ?? o.items.reduce((s, i) => s + i.price * i.qty, 0);

export const orderDate = (iso: string) =>
	new Date(iso).toLocaleDateString(undefined, {
		weekday: "short",
		month: "short",
		day: "numeric",
		year: "numeric",
	});

export const orderProduct = (item: OrderItem) => shoeById(item.productId);
