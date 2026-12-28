<script lang="ts">
	import x3icon from "#lib/assets/x3icon.jpg";
    import Bell from '@lucide/svelte/icons/bell';
	import Volume2 from '@lucide/svelte/icons/volume-2';
    import { page } from '$app/state';
    import X3clock from "./X3clock.svelte";
    import pokopoko from "#lib/assets/pokopoko.wav";
    import { browser } from "$app/env";

	let {showClock}:{showClock: boolean} = $props()
    let bindX3clock = {progress: 0, now: new Date()};
    let audioStatus=$state({volume: 0.5,currentTime: 0, isPlaying: false});
    let audio = $state<HTMLAudioElement | undefined>();
    let isRangOff=false
    let showAudioParam = $state(false);

    function saveAudioVolume(){
        localStorage.setItem("audio_vol", String(audioStatus.volume));
    }

    
    async function audioPlay() {
        if (!browser || !audio || isRangOff) {
            return;
        }
        audio.volume = audioStatus.volume;
        audio.currentTime=audioStatus.currentTime;
        audio.currentTime = audioStatus.currentTime;
        await audio.play();
        audioStatus.isPlaying = true;
    }
</script>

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
      {#if showClock}
      <div class="transition ">
        <X3clock bind:progress={bindX3clock.progress} bind:now={bindX3clock.now}/>
      </div>
      {/if}
      <audio src={pokopoko} bind:this={audio}></audio>


	</div>

	<div class="flex gap-4 justify-center items-center relative">
		<button
		class="relative rounded-full bg-white/10 p-2 transition-colors hover:bg-white/20"
		aria-label="volume-control"
        onclick={()=>{showAudioParam=!showAudioParam}}
	  >
		<Volume2 size={20} />

	</button>
    {#if showAudioParam}
           <label class="p-2 bg-transparent absolute right-0 top-10">
        <input type="range" class="accent-purple-800" min="0" max="1" step="0.01" bind:value={audioStatus.volume}  onchange={()=>{saveAudioVolume()}} />
    </label>
    {/if}
 
		<a
	  class="relative rounded-full bg-white/10 p-2 transition-colors hover:bg-white/20"
	  aria-label="notification"
	  href="/notifications"
	>
	  <Bell size={20} />
	  <!-- 未読バッジがあれば -->
	  <span class="absolute right-1 top-1 h-2 w-2 rounded-full bg-red-500"></span>
	</a>
		
	</div>
  

  </header>
  <div>
    <!-- <button onclick={() => {audioPlay()}}>Play</button> -->
  </div>