export interface AccentTheme {
	id: string;
	label: string;
	color: string;
}

export const accentThemes: AccentTheme[] = [
	{ id: "terracotta", label: "Terracotta", color: "#d95f42" },
	{ id: "ocean", label: "Ocean", color: "#3d6fd6" },
	{ id: "forest", label: "Forest", color: "#2c7a47" },
	{ id: "violet", label: "Violet", color: "#7c5cd6" },
	{ id: "rose", label: "Rose", color: "#db4f72" },
];

const STORAGE_KEY = "menow-accent";
const VARS = ["--primary", "--ring", "--sidebar-primary"] as const;

export function accentThemeById(id: string) {
	return accentThemes.find(t => t.id === id) ?? accentThemes[0];
}

function applyAccent(id: string | null) {
	const root = document.documentElement;
	if (!id || id === "terracotta") {
		for (const v of VARS) root.style.removeProperty(v);
		return;
	}
	const theme = accentThemeById(id);
	for (const v of VARS) root.style.setProperty(v, theme.color);
}

export function useAccentColor() {
	const id = useLocalStorage<string>(STORAGE_KEY, "terracotta");

	function set(next: string) {
		id.value = next;
		if (import.meta.client) applyAccent(next);
	}

	function init() {
		if (import.meta.client) applyAccent(id.value);
	}

	return { id, set, init, themes: accentThemes };
}
