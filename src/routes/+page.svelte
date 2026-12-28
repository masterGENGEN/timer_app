<script lang="ts">
    import { browser } from "$app/env";
    import bell_sound from "#lib/assets/pokopoko.wav";
    import { onMount } from "svelte";
    import Camera from "@lucide/svelte/icons/camera";
    import Megaphone from "@lucide/svelte/icons/megaphone"
    import Heart from "@lucide/svelte/icons/heart";
    import { enhance } from "$app/forms";
    import LikeBtn from "#lib/components/LikeBtn.svelte";
    import SelectModal from "#lib/components/SelectModal.svelte";
    import X3clock from "#lib/components/X3clock.svelte";
    import Hourglass from "@lucide/svelte/icons/hourglass";

    let now=$state(new Date());
    const weekDaysEn = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    let dayProgress = $state(0);

    let hasRangSlot = -1;
    function checkAlarm(now: Date) {
        const currentSlot = Math.floor(now.getTime() / 1200000);

        if (hasRangSlot !== -1 && currentSlot > hasRangSlot) {
            bell();
        }

        hasRangSlot = currentSlot;
    }
    let audio = $state<HTMLAudioElement | undefined>();
    let isRangOff = false;
    let audio_volume = $state(0.5);
    async function bell() {
        if (!browser || !audio || isRangOff) {
            return;
        }
        audio.currentTime = 0;

        try {
            await audio.play();
        } catch (error) {
            console.error("Audio playback failed:", error);
        }
    }

    function saveConfig() {
        localStorage.setItem("audio_vol", String(audio_volume));
        localStorage.setItem("show_currency_time", String(show_currency_time));
    }
    function getConfig() {
        show_currency_time = Boolean(
            localStorage.getItem("show_currency_time"),
        );
    }

    onMount(() => {
        if (audio) {
            let audio_vol = localStorage.getItem("audio_vol");
            if (audio_vol) {
                audio_volume = Number(audio_vol);
                getConfig();
            }
            audio.volume = 0.5;
        }
        // updateTime();
        // const timer = setInterval(updateTime, 1000);

        // return () => {
        //     clearInterval(timer);
        // };
    });
    let show_currency_time = $state(true);


    const skyStops = [
        { at: 0, color: [23, 27, 61] }, // late night
        { at: 0.2, color: [119, 112, 169] }, // dawn
        { at: 0.25, color: [230, 154, 131] }, // sunrise
        { at: 0.35, color: [104, 169, 213] }, // morning
        { at: 0.55, color: [104, 169, 213] }, // noon
        { at: 0.68, color: [231, 139, 98] }, // sunset
        { at: 0.76, color: [181, 108, 131] }, // evening
        { at: 0.86, color: [72, 70, 111] }, // night
        { at: 1, color: [23, 27, 61] }, // late
    ];
    function getSkyColor(progress: number) {
        const rightIndex = skyStops.findIndex((stop) => stop.at >= progress);

        if (rightIndex === 0) {
            return `rgb(${skyStops[0].color.join(", ")})`;
        }

        const right = skyStops[rightIndex];
        const left = skyStops[rightIndex - 1];

        const ratio = (progress - left.at) / (right.at - left.at);

        const rgb = left.color.map((value, i) =>
            Math.round(value + (right.color[i] - value) * ratio),
        );

        return `rgb(${rgb.join(", ")})`;
    }

    let {data,form}=$props();
    let liked=$state(data.alreadyLiked);
</script>

<div
    class="max-w-full p-6 w-full h-screen border text-white transition-colors duration-1000 rounded-t-md"
    style={`background-color: ${getSkyColor(dayProgress)}`}
>
<LikeBtn likesCount={data.likes_count} alreadyLiked={liked} />

    <div
        class="text-white-400 w-full h-full m-auto flex flex-col justify-center items-center gap-5"
    >
        <div class="flex flex-col items-center justify-center p-2 bg-black">
            <div class="lg:text-5xl md:text-xl sm:text-md border-b flex gap-2">
                <span>{now ? weekDaysEn[now.getDay()] : ""}</span>
                <span>{now.getMonth()}</span><sapn>/</sapn><span
                    >{now.getDate()}</span
                >
            </div>


            <div style="font-size: 7rem;">
                <X3clock bind:progress={dayProgress} bind:now={now}/>
            </div>
        </div>
        <audio bind:this={audio} id="bell" bind:volume={audio_volume} src={bell_sound}></audio>

        <!-- <SelectModal/> -->


        <div class="bg-purple-800 rounded-full w-[2rem] h-[2rem] flex justify-center items-center ">
            <a
                class=" w-[1.5rem] h-[1.5rem] cursor-pointer transition hover:scale-110 active:scale-95"
                href="/timer"
            >
                <Hourglass />
            </a>
        </div>
    </div>
</div>

<style>
    .progressCircle {
        position: relative;
        transform-origin: 50% 50%;
        transform: rotate(-90deg);
    }
</style>