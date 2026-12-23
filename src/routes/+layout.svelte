<script lang="ts">
	import '../app.css';
	import { resolve } from '$app/paths';
	import { Toaster } from 'svelte-sonner';
	import { initializeStores } from '#lib/stores.svelte.js';
	import SendIcon from '#lib/icons/sendIcon.svelte';
	import GithubIcon from '#lib/icons/githubIcon.svelte';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
	initializeStores();
</script>

<Toaster />

<div class="flex min-h-dvh flex-col bg-linear-to-br/srgb from-gray-100 to-blue-50">
	<a href={resolve('/(home)')} class="flex items-center gap-2 p-5 text-xl font-medium">
		<SendIcon class="h-5 w-5" />
		send.
	</a>
	<div class="mx-2 my-4 flex grow flex-col rounded-xl bg-white shadow-lg sm:mx-16 lg:my-8">
		{@render children()}
	</div>
	<footer class="mt-auto flex flex-wrap items-center justify-between gap-2 px-6 py-4">
		<a
			href="https://www.puntogris.com/"
			target="_blank"
			class="rounded-xs bg-black px-2 py-0.5 text-sm font-semibold text-white hover:underline"
		>
			https://puntogris.com
		</a>
		<div class="flex gap-3">
			<a
				href="https://www.github.com/puntogris/send-site"
				target="_blank"
				class="flex items-center gap-1 text-sm text-gray-500 hover:underline"
			>
				<GithubIcon class="h-4 w-4" />
				Github
			</a>
		</div>
	</footer>
</div>
