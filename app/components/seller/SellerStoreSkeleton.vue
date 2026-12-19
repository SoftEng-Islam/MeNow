<template>
	<div class="mx-auto max-w-7xl px-4 pt-6 sm:px-6">
		<div class="overflow-hidden rounded-[2rem] border border-border bg-card">
			<div class="h-40 animate-pulse bg-muted sm:h-52" />
			<div class="px-5 pb-6 sm:px-8">
				<div class="-mt-12 flex items-end gap-4 sm:-mt-14">
					<div class="h-24 w-24 animate-pulse rounded-[1.75rem] border-4 border-card bg-muted sm:h-28 sm:w-28" />
					<div class="flex-1 space-y-2 pb-2">
						<div class="h-7 w-56 animate-pulse rounded-lg bg-muted" />
						<div class="h-4 w-72 animate-pulse rounded-lg bg-muted" />
						<div class="h-3 w-80 animate-pulse rounded-lg bg-muted" />
					</div>
				</div>
				<div class="mt-5 h-10 w-full animate-pulse rounded-full bg-muted sm:max-w-xl" />
			</div>
		</div>

		<div class="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
			<div v-for="i in 5" :key="i" class="h-28 animate-pulse rounded-2xl border border-border bg-card" />
		</div>

		<div class="mt-4 flex gap-2 overflow-hidden border-y border-border py-3">
			<div v-for="i in 5" :key="i" class="h-9 w-28 shrink-0 animate-pulse rounded-full bg-muted" />
		</div>

		<div class="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
			<div v-for="i in 8" :key="i" class="h-72 animate-pulse rounded-3xl border border-border bg-card" />
		</div>
	</div>
</template>
