<script lang="ts">
	import './layout.css';
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<header class="p-2 bg-black text-white text-lg"><h1><a class="text-2xl" href="https://x.com/EngSaa1063939">X</a>3Timer</h1></header>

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