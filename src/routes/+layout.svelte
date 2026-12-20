<script lang="ts">
	import './layout.css';
	import favicon from '#lib/assets/favicon.svg';
	import x3icon from "#lib/assets/x3icon.jpg";
	import type { LayoutProps } from './$types';
    import Bell from '@lucide/svelte/icons/bell';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={x3icon} />
</svelte:head>

<header class="flex items-center justify-between bg-black px-6 py-3 text-white">
	<div class="flex items-center gap-3">
	  <a
		href="https://x.com/EngSaa1063939"
		target="_blank"
		rel="noopener noreferrer"
		class="flex items-center gap-2 rounded-lg bg-white/10 px-3 py-1.5 transition-colors hover:bg-white/20"
	  >
		<svg
		  xmlns="http://www.w3.org/2000/svg"
		  width="20"
		  height="20"
		  viewBox="0 0 24 24"
		  fill="currentColor"
		>
		  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
		</svg>
		<span class="hidden">author's x</span>
	  </a>
	  <a href="/"><span class="text-lg font-bold">3Timer</span></a>

	</div>
  
	<a
	  class="relative rounded-full bg-white/10 p-2 transition-colors hover:bg-white/20"
	  aria-label="notification"
	  href="/notifications"
	>
	  <Bell size={20} />
	  <!-- 未読バッジがあれば -->
	  <span class="absolute right-1 top-1 h-2 w-2 rounded-full bg-red-500"></span>
	</a>
  </header>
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