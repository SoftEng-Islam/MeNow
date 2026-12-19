export type CreditTxType = "earned" | "refund" | "spent" | "expired" | "adjustment";

export interface CreditTransaction {
	id: string;
	date: string; // ISO
	description: string;
	orderId?: string;
	type: CreditTxType;
	/** positive = credit added, negative = credit spent/removed */
	amount: number;
	balanceAfter: number;
}

export const creditTransactions: CreditTransaction[] = [
	{
		id: "tx-101",
		date: "2026-12-15T09:12:00Z",
		description: "Credits earned — 5% back on AeroKnit Runner",
		orderId: "MEN-90412",
		type: "earned",
		amount: 6.45,
		balanceAfter: 42.1,
	},
	{
		id: "tx-100",
		date: "2026-12-14T10:30:00Z",
		description: "Order refund — CloudCourt Low returned",
		orderId: "MEN-89980",
		type: "refund",
		amount: 18.5,
		balanceAfter: 35.65,
	},
	{
		id: "tx-99",
		date: "2026-12-08T18:45:00Z",
		description: "Credits applied at checkout — TerraGrip GTX",
		orderId: "MEN-89112",
		type: "spent",
		amount: -20,
		balanceAfter: 17.15,
	},
	{
		id: "tx-98",
		date: "2026-11-30T12:00:00Z",
		description: "Credits earned — welcome bonus",
		type: "earned",
		amount: 10,
		balanceAfter: 37.15,
	},
	{
		id: "tx-97",
		date: "2026-11-22T15:20:00Z",
		description: "Credits earned — 5% back on Wingtip Oxford",
		orderId: "MEN-88731",
		type: "earned",
		amount: 6.95,
		balanceAfter: 27.15,
	},
	{
		id: "tx-96",
		date: "2026-11-15T08:05:00Z",
		description: "Credits expired (12-month validity)",
		type: "expired",
		amount: -4.2,
		balanceAfter: 20.2,
	},
	{
		id: "tx-95",
		date: "2026-11-02T11:33:00Z",
		description: "Credits earned — 5% back on driving loafers",
		orderId: "MEN-87902",
		type: "earned",
		amount: 3.95,
		balanceAfter: 24.4,
	},
	{
		id: "tx-94",
		date: "2026-10-30T09:00:00Z",
		description: "Goodwill credit — delayed delivery",
		type: "adjustment",
		amount: 15,
		balanceAfter: 20.45,
	},
];

export const creditBalance = creditTransactions[0]!.balanceAfter;

export const creditTotals = {
	earned: creditTransactions
		.filter(t => t.amount > 0)
		.reduce((s, t) => s + t.amount, 0),
	spent: Math.abs(
		creditTransactions.filter(t => t.amount < 0).reduce((s, t) => s + t.amount, 0),
	),
};

// Loyalty points: every $1 of credits earned = 100 MeNow Points.
export const meNowPoints = Math.round(creditTotals.earned * 100);

export const loyaltyTier = (() => {
	if (meNowPoints >= 25000) return { name: "Platinum", next: null as number | null, nextName: null as string | null, floor: 25000 };
	if (meNowPoints >= 10000) return { name: "Gold", next: 25000, nextName: "Platinum", floor: 10000 };
	if (meNowPoints >= 3000) return { name: "Silver", next: 10000, nextName: "Gold", floor: 3000 };
	return { name: "Member", next: 3000, nextName: "Silver", floor: 0 };
})();

export const creditTxDate = (iso: string) =>
	new Date(iso).toLocaleDateString(undefined, {
		month: "short",
		day: "numeric",
		year: "numeric",
	});

export const creditTxMeta: Record<CreditTxType, { label: string; class: string }> = {
	earned: { label: "Earned", class: "bg-chart-3/15 text-chart-3" },
	refund: { label: "Refund", class: "bg-primary/12 text-primary" },
	spent: { label: "Spent", class: "bg-secondary text-secondary-foreground" },
	expired: { label: "Expired", class: "bg-warning/15 text-warning" },
	adjustment: { label: "Adjustment", class: "bg-accent text-accent-foreground" },
};
