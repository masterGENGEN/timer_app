<script lang="ts">
	import './layout.css';
	import x3icon from "#lib/assets/x3icon.jpg";
	import type { LayoutProps } from './$types';
    import Bell from '@lucide/svelte/icons/bell';
	import Volume2 from '@lucide/svelte/icons/volume-2';
    import { page } from '$app/state';
    import Header from '#lib/components/Header.svelte';

	let { children }: LayoutProps = $props();
    let showClock = $derived(page.url.pathname !== '/');
</script>

<svelte:head>
	<link rel="icon" href={x3icon} />
</svelte:head>

<Header showClock={showClock}/>
<div class="h-screen">
	{@render children()}

</div>
<footer class="h-auto bg-black text-white p-4">
	<div class="p-2 bg-black text-white text-lg"><h1><a class="text-2xl" href="https://x.com/EngSaa1063939">X</a>3Timer</h1></div>
	<nav class="border-t py-2">
		<ul class="flex wrap gap-5">
		<li>How was your day?</li>
			<!-- <li><a href="#d">home</a></li>
			<li><a href="#d">about</a></li>
			<li><a href="#d">support</a></li>
			<li><a href="#d">copyright</a></li>
			<li><a href="#d">contact</a></li> -->

		</ul>
		
	</nav>
</footer>