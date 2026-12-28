<script lang="ts">
    import { browser } from "$app/env";
    import pokopoko from "#lib/assets/pokopoko.wav";


    let audioStatus = $state({ currentTime: 0, isPlaying: false });
    let audio = $state<HTMLAudioElement | undefined>();
    let isRangOff = false;

    export async function audioPlay() {
        if (!browser || !audio || isRangOff) {
            return;
        }
        audio.volume = localStorage.getItem("audio_vol")
            ? Number(localStorage.getItem("audio_vol"))
            : 0.5;
        audio.currentTime = audioStatus.currentTime;
        await audio.play();
        audioStatus.isPlaying = true;
    }
</script>

<audio src={pokopoko} bind:this={audio}></audio>
