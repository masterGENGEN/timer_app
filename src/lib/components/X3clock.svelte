<script lang="ts">
    import { onMount } from "svelte";
    import pokopoko from "#lib/assets/pokopoko.wav";
    import { browser } from "$app/env";

    let {
        progress = $bindable(),
        now = $bindable(),
    }: { progress: number; now: Date;} = $props();

    onMount(() => {
        const interval = setInterval(() => {
            now = new Date();
            checkAlarm(now)
            progress = calculateX3timer(now).progress;
        }, 1000);
        return () => clearInterval(interval);
    });
    type timeT = {
        y: string;
        m: string;
        d: number;
        dow: number;
        h: string;
        min: string;
    };
    let time: undefined | null | timeT = $state(null);
    let x3 = $derived.by(() => {
        if (!now) return { x3h: "00", x3m: "00" };
        const x3calc = calculateX3timer(now);
        return {
            x3h: x3calc.x3hour,
            x3m: x3calc.x3min,
        };
    });

    function calculateX3timer(now: Date) {
        const totalSeconds =
            now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();

        const x3totalSeconds = totalSeconds * 3;
        const x3time = x3totalSeconds % 86400;
        const isPast20min = x3totalSeconds % 1200 === 0;

        return {
            x3days: Math.floor(x3totalSeconds / 86400),

            x3time: x3time,

            x3hour: String(Math.floor(x3time / 3600)).padStart(2, "0"),

            x3min: String(Math.floor((x3time % 3600) / 60)).padStart(2, "0"),

            progress: x3time / 86400,
        };
    }

    let audioStatus = $state({ currentTime: 0, isPlaying: false });
    let audio = $state<HTMLAudioElement | undefined>();
    let isRangOff = false;

    export async function audioPlay() {
        if (!browser || !audio || isRangOff) {
            return;
        }
        audio.volume = localStorage.getItem("audio_vol") ? Number(localStorage.getItem("audio_vol")) : 0.5;
        audio.currentTime = audioStatus.currentTime;
        await audio.play();
        audioStatus.isPlaying = true;
    }

    let lastChimeSlot = -1;

    function checkAlarm(now: Date) {
        const totalSeconds = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();

        const currentSlot = Math.floor(totalSeconds / 1200);

        if (lastChimeSlot === -1) {
            lastChimeSlot = currentSlot;
            return;
        }

        if (currentSlot !== lastChimeSlot) {
            lastChimeSlot = currentSlot;
            audioPlay();
        }
    }
</script>

<!-- <h2 class="" style="font-size: 7rem; ">{x3?.x3h}:{x3?.x3m}</h2> -->
<h2 class="">{x3?.x3h}:{x3?.x3m}</h2>
<audio src={pokopoko} bind:this={audio}></audio>
