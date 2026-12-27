<script lang="ts">
    import { browser } from "$app/env";
    import bell_sound from "#lib/assets/pokopoko.wav";
    import { onMount } from "svelte";
    import Camera from "@lucide/svelte/icons/camera";
    import Megaphone from "@lucide/svelte/icons/megaphone"
    import Heart from "@lucide/svelte/icons/heart";
    import { enhance } from "$app/forms";
    import LikeBtn from "#lib/components/LikeBtn.svelte";
    type timeT = {
        y: string;
        m: string;
        d: number;
        dow: number;
        h: string;
        min: string;
    };
    let time: undefined | null | timeT = $state(null);
    let x3:
        | {
              x3h: string;
              x3m: string;
          }
        | undefined = $state(undefined);

    let x3days = $state(0);
    const weekDaysEn = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    let dayProgress = $state(0);

    function updateTime() {
        const now = getTime();
        const year = String(now.getFullYear());
        const month = String(now.getMonth() + 1).padStart(2, "0");
        const dotw = now.getDay();
        const day = now.getDate();
        const hour = String(now.getHours()).padStart(2, "0");
        const min = String(now.getMinutes()).padStart(2, "0");

        const x3calc = calculateX3timer(now);

        checkAlarm(now);

        x3days = x3calc.x3days;
        dayProgress = x3calc.dayProgress;

        x3 = {
            x3h: x3calc.x3hour,
            x3m: x3calc.x3min,
        };
        time = {
            y: year,
            m: month,
            d: day,
            dow: dotw,
            h: hour,
            min: min,
        };
    }

    function getTime() {
        return new Date();
    }
    function calculateX3timer(now: Date) {
        const totalSeconds =
            now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();

        const x3totalSeconds = totalSeconds * 3;
        const x3time = x3totalSeconds % 86400;

        return {
            x3days: Math.floor(x3totalSeconds / 86400),

            x3time: x3time,

            x3hour: String(Math.floor(x3time / 3600)).padStart(2, "0"),

            x3min: String(Math.floor((x3time % 3600) / 60)).padStart(2, "0"),

            dayProgress: (x3totalSeconds % 86400) / 86400, //背景の描画
        };
    }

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
        localStorage.setItem("set_timer_defo", set_timer_defo);
        localStorage.setItem("set_timer_screen", set_timer_screen);
        localStorage.setItem("total_timer_sec", String(total_timer_sec));
    }
    function getConfig() {
        show_currency_time = Boolean(
            localStorage.getItem("show_currency_time"),
        );
        set_timer_defo = String(localStorage.getItem("set_timer_defo"));
        set_timer_screen = String(localStorage.getItem("set_timer_screen"));
        total_timer_sec = Number(localStorage.getItem("total_timer_sec"));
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
        updateTime();
        const timer = setInterval(updateTime, 1000);

        return () => {
            clearInterval(timer);
            clearInterval(intervalId);
        };
    });
    let show_currency_time = $state(true);

    let set_timer_defo = $state("0:00");
    let set_timer_screen = $state("0:00");
    let total_timer_min = 0;
    let total_timer_sec = $state(0); // 残り秒数も UI に表示したいので $state
    let intervalId = <null | any>null;
    let is_running = $state(false);
    let istimer_countanue = $state(false);
    let time_left = $state<null | { hh: number; mm: number }>(null);

    let initial_timer_sec = 0;

    function timerSetting() {
        const d1 = set_timer_defo.split(":");
        const h = Math.floor(Number(d1[0]) * 60);
        const m = Math.floor(Number(d1[1]));
        total_timer_min = h + m;
        total_timer_sec = Math.floor((total_timer_min * 60) / 3);
        updateScreen();
        initial_timer_sec = total_timer_sec;
    }

    function tick() {
        if (total_timer_sec <= 0) {
            bell();
            console.log("rang!!");
            stop();
            clearInterval(intervalId);
            intervalId = null;
            is_running = false;
            return;
        }
        total_timer_sec--;
        console.log(total_timer_sec);
    }

    function updateScreen() {
        const total_m = String(
            Math.floor(((total_timer_sec * 3) / 60) % 60),
        ).padStart(2, "0");
        const total_h = String(
            Math.floor((total_timer_sec * 3) / 3600),
        ).padStart(2, "0");

        set_timer_screen = total_h + ":" + total_m;
    }
    function timerOn() {
        if (is_running) return;
        if (total_timer_sec === 0) {
            total_timer_sec = Math.floor((total_timer_min * 60) / 3);
        }
        if (total_timer_sec <= 0) return;
        is_running = true;
        intervalId = setInterval(() => {
            tick();
            updateScreen();
        }, 1000);
    }

    function stop() {
        clearInterval(intervalId);
        intervalId = null;
        is_running = false;
    }

    function reset() {
        clearInterval(intervalId);
        intervalId = null;
        is_running = false;
        set_timer_defo = "0:00";
        set_timer_screen = "0:00";
    }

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
    class="max-w-full p-6 w-full h-full border text-white transition-colors duration-1000 rounded-t-md"
    style={`background-color: ${getSkyColor(dayProgress)}`}
>
<!-- <div class="rounded-full text-xl border-purple-800 border border-2 w-12 h-12 flex justify-center items-center box-shadow">❤️</div> -->
<LikeBtn likesCount={data.likes_count} alreadyLiked={liked} />

    <div
        class="text-white-400 w-full h-full m-auto flex flex-col justify-center items-center gap-5"
    >
        <div class="flex flex-col items-center justify-center p-2 bg-black">
            <div class="lg:text-5xl md:text-xl sm:text-md border-b flex gap-2">
                <span>{time ? weekDaysEn[time.dow] : ""}</span>
                <span>{time?.m}</span><sapn>/</sapn><span
                    >{time?.d ? time.d + x3days : 0}</span
                >
            </div>

            {#if show_currency_time}
                <span>{time?.h}:{time?.min}</span>
            {/if}

            <div>
                <h2 class="" style="font-size: 7rem; ">{x3?.x3h}:{x3?.x3m}</h2>
            </div>
        </div>
        <audio bind:this={audio} id="bell" bind:volume={audio_volume} src={bell_sound}></audio>

        <dialog
            id="modal1"
            class="m-auto w-[90%] max-w-[480px]rounded-xl shadow-[0_10px_25px_rgba(0,0,0,0.2)] backdrop:bg-black/50 backdrop:backdrop-blur-sm bg-white"
        >
            <div class="p-6 flex flex-col gap-4">
                <div class=" flex justify-between">
                    <h2 class="text-lg">Settings</h2>
                    <button
                        onclick={() => {
                            (
                                document.getElementById(
                                    "modal1",
                                ) as HTMLDialogElement
                            ).close();
                            saveConfig()
                        }}>X</button
                    >
                </div>
                <!-- <label
                    >Frecuency of the sound
                    <select>
                        <option>1 hour</option>
                        <option>3 hour</option>
                        <option>12 hour</option>
                    </select>
                </label> -->
                <label
                    >Show currency time
                    <input type="checkbox" bind:checked={show_currency_time} />
                </label>
                <form>
                    Sound
                    <audio id="myAudio" src={bell_sound} controls bind:volume={audio_volume}></audio>
                    <input type="range" bind:value={audio_volume} min="0" max="1" step="0.01"/>
                </form>

                <label
                    ><h2>Set Timer</h2>
                    {set_timer_screen}
                    <input
                        type="time"
                        bind:value={set_timer_defo}
                        onchange={() => {
                            timerSetting();
                        }}
                    />
                </label>
                <div class="flex gap-2 justify-center">
                    {#if !is_running}
                        <button
                            onclick={() => {
                                timerOn();
                            }}
                            >start
                        </button>
                    {:else}
                        <button
                            onclick={() => {
                                stop();
                            }}
                            >stop
                        </button>
                    {/if}
                    <button
                        onclick={() => {
                            reset();
                        }}>reset</button
                    >
                </div>

                <!-- <label>set background_img</label> -->
            </div>
        </dialog>
        <!-- <div class="flex gap-4"><span>Msg</span><span>Apps</span></div> -->
        <!-- 
    <p class="mt-5 bg-gray-500 w-full">同じ時間帯の投稿がお互い見れるヨ!!BANデキルヨ<span class="size-lg">♡</span></p>
    <p class="mt-5 bg-gray-500 w-full">友達のタイマー仕様を見レルヨ!!BANデキルヨ<span class="size-lg">♡</span></p>
    <p class="mt-5 bg-gray-500 w-full">Yいいね,N消去,B非表示!!ショートカットあるよ！<span class="size-lg">♡</span></p> -->
    {#if is_running}
    <div class="relative">
        <svg viewBox="0 0 100 100" width="100" height="100" fill="none">
            <circle cx="50" cy="50" r="45" stroke="lightgray" stroke-width="10"/>
            <circle cx="50" cy="50" r="45" stroke="purple" stroke-width="10" stroke-dasharray="282.6 282.6" stroke-dashoffset={282.6 * (1 - total_timer_sec / initial_timer_sec)} class="progressCircle transition-[stroke-dashoffset] duration-1000 ease-linear" />
         
        </svg>
        <div class="absolute inset-0 flex items-center justify-center">{set_timer_screen}</div>

    </div>
    {/if}

    

        <div class="bg-purple-800 rounded-full w-[2rem] h-[2rem] flex justify-center items-center ">
            <button
                class=" w-[1.5rem] h-[1.5rem] cursor-pointer"
                onclick={() => {
                    (
                        document.getElementById("modal1") as HTMLDialogElement
                    ).showModal();
                }}
            >
                <Megaphone />
            </button>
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