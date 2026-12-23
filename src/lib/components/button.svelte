<script lang="ts">
	import type { HTMLButtonAttributes } from 'svelte/elements';
	import { twMerge } from 'tailwind-merge';

	type Props = Omit<HTMLButtonAttributes, 'class' | 'onclick'> & {
		class?: string;
		variant?: 'solid' | 'outline' | 'ghost';
		onClick?: () => void;
		loading?: boolean;
	};

	let {
		variant = 'solid',
		onClick,
		loading = false,
		disabled,
		class: className,
		children,
		...attributes
	}: Props = $props();
</script>

<button
	{...attributes}
	class={twMerge(
		'flex items-center justify-center rounded-lg border px-5 py-2 text-sm',
		variant === 'solid'
			? 'border-transparent bg-blue-600 text-white hover:bg-blue-700'
			: variant === 'outline'
				? 'border-blue-400 text-blue-600 hover:border-blue-500'
				: 'border-transparent text-white hover:text-blue-500',
		className
	)}
	disabled={loading || disabled}
	onclick={onClick}
>
	{#if loading}
		<div
			class={twMerge(
				'size-5 animate-spin rounded-full border border-current border-t-transparent',
				variant === 'solid' ? ' text-white' : ' text-blue-500'
			)}
			role="status"
			aria-label="loading"
		></div>
	{:else}
		{@render children?.()}
	{/if}
</button>
