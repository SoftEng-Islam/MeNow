export default defineNuxtPlugin(() => {
	// Re-apply the persisted accent before first paint.
	const stored = localStorage.getItem("menow-accent");
	if (!stored || stored === "terracotta") return;

	const root = document.documentElement;
	const color = {
		ocean: "#3d6fd6",
		forest: "#2c7a47",
		violet: "#7c5cd6",
		rose: "#db4f72",
	}[stored];
	if (!color) return;
	for (const v of ["--primary", "--ring", "--sidebar-primary"] as const) {
		root.style.setProperty(v, color);
	}
});
