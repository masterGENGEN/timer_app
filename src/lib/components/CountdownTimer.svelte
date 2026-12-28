<script lang="ts">
    import { onMount } from "svelte";

    let { onBell }: { onBell: () => void } = $props();

    let intervalId: ReturnType<typeof setInterval> | null = null;

    let setTimer = $state("00:00");
    let totalSeconds = $state(0);
    let initialSeconds = $state(0);
    let isRunning = $state(false);

    // exchange totalSeconds to virtual time (3x speed)
    let screenTime = $derived.by(() => {
        const virtualSeconds = totalSeconds * 3;
        const hours = Math.floor(virtualSeconds / 3600);
        const minutes = Math.floor((virtualSeconds % 3600) / 60);

        return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
    });
    

    const circumference = 2 * Math.PI * 45;

    let progress = $derived(
        initialSeconds > 0 ? totalSeconds / initialSeconds : 0,
    );

    function saveTimerConfig() {
        localStorage.setItem("set_timer_defo", setTimer);
        localStorage.setItem("total_timer_sec", String(totalSeconds));
    }

    function timerSetting() {
        const [hours, minutes] = setTimer.split(":").map(Number);

        const totalMinutes = hours * 60 + minutes;

        // 仮想時間を3倍速で進めるため、実時間は1/3
        totalSeconds = Math.floor((totalMinutes * 60) / 3);
        initialSeconds = totalSeconds;

        saveTimerConfig();
    }

    function tick() {
        if (totalSeconds <= 1) {
            totalSeconds = 0;
            stop();
            onBell();
            return;
        }

        totalSeconds -= 1;
    }

    function timerOn() {
        if (isRunning) return;

        // 一度終了したタイマーを再スタートする場合
        if (totalSeconds === 0) {
            const [hours, minutes] = setTimer.split(":").map(Number);
            totalSeconds = Math.floor(((hours * 60 + minutes) * 60) / 3);
            initialSeconds = totalSeconds;
        }

        if (totalSeconds <= 0) return;

        isRunning = true;

        intervalId = setInterval(tick, 1000);
    }

    function stop() {
        if (intervalId !== null) {
            clearInterval(intervalId);
            intervalId = null;
        }

        isRunning = false;
    }

    function reset() {
        stop();

        setTimer = "00:00";
        totalSeconds = 0;
        initialSeconds = 0;

        saveTimerConfig();
    }

    onMount(() => {
        const savedTime = localStorage.getItem("set_timer_defo");
        const savedSeconds = localStorage.getItem("total_timer_sec");

        if (!savedTime) {
            setTimer="00:00";
        }else{
            setTimer = savedTime;
        }

        if (savedSeconds !== null) {
            totalSeconds = Number(savedSeconds);
            initialSeconds = totalSeconds;
        }

        return () => {
            stop();
        };
    });
</script>

<!-- Settings ダイアログ内に配置する設定UI -->


<!-- カウントダウン中の円形表示 -->
    <div class="mt-5 flex justify-center">
        <div class="relative h-[20rem] w-[20rem]">
            <svg viewBox="0 0 100 100" class="h-full w-full">
                <circle
                    cx="50"
                    cy="50"
                    r="45"
                    fill="none"
                    stroke="currentColor"
                    stroke-opacity="0.2"
                    stroke-width="8"
                />

                <circle
                    cx="50"
                    cy="50"
                    r="45"
                    fill="none"
                    stroke="#A78BFA"
                    stroke-width="8"
                    stroke-linecap="round"
                    stroke-dasharray={circumference}
                    stroke-dashoffset={circumference * (1 - progress)}
                    class="progress-circle transition-[stroke-dashoffset] duration-1000 ease-linear"
                />
            </svg>

            <div class="absolute inset-0 flex items-center justify-center">
            {#if isRunning || totalSeconds > 0}
            <span class="text-xl font-semibold tabular-nums">
                {screenTime}
            </span>           
             {:else}
             <label>
                <input
                type="time"
                bind:value={setTimer}
                onchange={timerSetting}
                disabled={isRunning}
                class="rounded-lg outline-none bg-transparent px-3 py-2 text-2xl transition font-semibold active:scale-95 focus:ring-2 focus:ring-violet-500"
            />
             </label>                
            {/if}
            </div>
        </div>
    </div>

    <section class="rounded-xl p-4 text-slate-800">
        <div class="mb-3 flex items-center justify-between">
        </div>
    
    
        <div class="mt-4 flex justify-center gap-2">
            {#if isRunning}
                <button
                    onclick={stop}
                    class="rounded-lg bg-pink-500 px-5 py-2 font-medium text-white transition hover:bg-pink-600 active:scale-95"
                >
                    Pause
                </button>
            {:else}
                <button
                    onclick={timerOn}
                    disabled={totalSeconds <= 0 && setTimer === "0:00"}
                    class="rounded-lg bg-violet-600 px-5 py-2 font-medium text-white transition hover:bg-violet-700 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
                >
                    Start
                </button>
            {/if}
    
            <button
                onclick={reset}
                class="rounded-lg border border-slate-300 px-5 py-2 font-medium text-slate-600 transition hover:bg-slate-100 active:scale-95"
            >
                Reset
            </button>
        </div>
    </section>