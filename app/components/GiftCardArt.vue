<script setup lang="ts">
/**
 * Washi-tape / sticker style SVG gift-card illustration per occasion.
 * Scrapbook look: dashed card border, tape corners, sticker badge motif.
 */
defineProps<{ occasion: string }>();
</script>

<template>
	<svg viewBox="0 0 200 120" class="h-full w-full" role="img" aria-hidden="true">
		<!-- card base with dashed border -->
		<rect x="10" y="12" width="180" height="96" rx="14" fill="var(--card)" stroke="var(--border)" stroke-width="1.5" stroke-dasharray="7 5" />

		<!-- washi tape corners -->
		<rect x="34" y="4" width="46" height="15" rx="3" fill="var(--primary)" fill-opacity="0.28" transform="rotate(-8 57 11)" />
		<rect x="122" y="4" width="46" height="15" rx="3" fill="var(--chart-3)" fill-opacity="0.28" transform="rotate(7 145 11)" />
		<rect x="30" y="101" width="42" height="13" rx="3" fill="var(--warning)" fill-opacity="0.3" transform="rotate(6 51 107)" />
		<rect x="128" y="101" width="42" height="13" rx="3" fill="var(--chart-5)" fill-opacity="0.28" transform="rotate(-7 149 107)" />

		<!-- sticker badge -->
		<circle cx="100" cy="60" r="32" fill="var(--card)" stroke="var(--primary)" stroke-width="2.5" stroke-dasharray="5 4" />
		<circle cx="100" cy="60" r="27" fill="none" stroke="var(--primary)" stroke-opacity="0.2" stroke-width="1" stroke-dasharray="2 4" />

		<!-- ===== occasion motif inside badge ===== -->
		<g>
			<!-- Christmas: snowflake -->
			<g v-if="occasion === 'christmas'" stroke="var(--primary)" stroke-width="3" stroke-linecap="round">
				<line x1="100" y1="44" x2="100" y2="70" />
				<line x1="100" y1="44" x2="100" y2="70" transform="rotate(60 100 57)" />
				<line x1="100" y1="44" x2="100" y2="70" transform="rotate(-60 100 57)" />
				<circle cx="100" cy="57" r="4" fill="var(--primary)" stroke="none" />
			</g>
			<!-- Any occasion: sparkles -->
			<g v-else-if="occasion === 'any'" fill="var(--primary)">
				<path d="M82 56 l3.5 9 9 3.5 -9 3.5 -3.5 9 -3.5 -9 -9 -3.5 9 -3.5 z" />
				<path d="M116 46 l2.5 6.5 6.5 2.5 -6.5 2.5 -2.5 6.5 -2.5 -6.5 -6.5 -2.5 6.5 -2.5 z" fill-opacity="0.55" />
				<circle cx="74" cy="74" r="3" fill-opacity="0.4" />
				<circle cx="126" cy="72" r="3" fill-opacity="0.4" />
			</g>
			<!-- MeNow gift card: gift box -->
			<g v-else-if="occasion === 'menow'">
				<rect x="80" y="60" width="40" height="20" rx="4" fill="var(--primary)" />
				<rect x="77" y="53" width="46" height="10" rx="4" fill="var(--primary)" fill-opacity="0.75" />
				<rect x="96" y="53" width="8" height="27" fill="var(--card)" opacity="0.85" />
				<circle cx="89" cy="49" r="5" fill="none" stroke="var(--primary)" stroke-width="2.5" />
				<circle cx="111" cy="49" r="5" fill="none" stroke="var(--primary)" stroke-width="2.5" />
			</g>
			<!-- Ramadan: crescent + star -->
			<g v-else-if="occasion === 'ramadan'">
				<circle cx="96" cy="60" r="16" fill="var(--primary)" fill-opacity="0.85" />
				<circle cx="103" cy="55" r="13" fill="var(--card)" />
				<path d="M118 46 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2 z" fill="var(--warning)" />
			</g>
			<!-- Congratulations: party popper + confetti -->
			<g v-else-if="occasion === 'congrats'">
				<path d="M86 48 L100 78 L114 48 Z" fill="var(--primary)" />
				<circle cx="100" cy="45" r="4.5" fill="var(--primary)" fill-opacity="0.7" />
				<rect x="80" y="40" width="4.5" height="4.5" rx="1" fill="var(--chart-3)" transform="rotate(-20 82 42)" />
				<rect x="114" y="38" width="4.5" height="4.5" rx="1" fill="var(--chart-5)" transform="rotate(20 116 40)" />
				<rect x="72" y="56" width="4.5" height="4.5" rx="1" fill="var(--warning)" transform="rotate(15 74 58)" />
				<rect x="122" y="58" width="4.5" height="4.5" rx="1" fill="var(--chart-3)" transform="rotate(-15 124 60)" />
			</g>
			<!-- Thank you: heart -->
			<g v-else-if="occasion === 'thanks'">
				<path
					d="M100 74 C 86 65 74 57 74 46 C 74 39 80 34 86 34 C 92 34 97 39 100 45 C 103 39 108 34 114 34 C 120 34 126 39 126 46 C 126 57 114 65 100 74 Z"
					fill="var(--destructive)"
				/>
				<path
					d="M100 70 C 90 63 82 56 82 48 C 82 43 86 40 90 40 C 94 40 98 44 100 48 C 102 44 106 40 110 40 C 114 40 118 43 118 48 C 118 56 110 63 100 70 Z"
					fill="var(--card)"
					opacity="0.3"
				/>
			</g>
			<!-- Anniversary: cake -->
			<g v-else-if="occasion === 'anniversary'">
				<line x1="100" y1="44" x2="100" y2="36" stroke="var(--primary)" stroke-width="2.5" stroke-linecap="round" />
				<ellipse cx="100" cy="34" rx="3" ry="4.5" fill="var(--warning)" />
				<rect x="80" y="46" width="40" height="14" rx="4" fill="var(--primary)" />
				<rect x="74" y="60" width="52" height="15" rx="4" fill="var(--primary)" fill-opacity="0.7" />
				<line x1="64" y1="77" x2="136" y2="77" stroke="var(--muted-foreground)" stroke-width="2.5" stroke-linecap="round" />
				<circle cx="88" cy="53" r="1.8" fill="var(--card)" />
				<circle cx="100" cy="53" r="1.8" fill="var(--card)" />
				<circle cx="112" cy="53" r="1.8" fill="var(--card)" />
			</g>
			<!-- fallback: gift -->
			<g v-else>
				<rect x="80" y="58" width="40" height="18" rx="4" fill="var(--primary)" />
				<rect x="77" y="51" width="46" height="9" rx="4" fill="var(--primary)" fill-opacity="0.75" />
				<circle cx="100" cy="47" r="4.5" fill="none" stroke="var(--primary)" stroke-width="2.5" />
			</g>
		</g>

		<!-- scattered confetti dots -->
		<circle cx="26" cy="30" r="2" fill="var(--chart-3)" fill-opacity="0.5" />
		<circle cx="174" cy="28" r="2" fill="var(--chart-5)" fill-opacity="0.5" />
		<circle cx="30" cy="88" r="2" fill="var(--warning)" fill-opacity="0.5" />
		<circle cx="170" cy="90" r="2" fill="var(--destructive)" fill-opacity="0.4" />

		<!-- brand tag -->
		<text x="100" y="106" text-anchor="middle" font-family="inherit" font-size="7" font-weight="700" letter-spacing="2" fill="var(--muted-foreground)">MENOW · GIFT CARD</text>
	</svg>
</template>
