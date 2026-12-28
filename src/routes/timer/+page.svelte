<script lang="ts">
    import Audio from "#lib/components/Audio.svelte";
    import CountdownTimer from "#lib/components/CountdownTimer.svelte";
    let audiofunction: Audio
    function handleBell() {
        audiofunction?.audioPlay();
    }
    
</script>

<CountdownTimer onBell={handleBell}/>
<Audio bind:this={audiofunction}/>