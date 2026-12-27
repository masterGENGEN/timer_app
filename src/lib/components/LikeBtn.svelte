<script lang="ts">
    import { enhance } from "$app/forms";
    import { refreshAll } from "$app/navigation";
    import Heart from "@lucide/svelte/icons/heart";

    let { likesCount, alreadyLiked }:{likesCount:number, alreadyLiked: boolean } = $props()
    let count = $state<number>(likesCount);
    let liked = $state<boolean>(alreadyLiked);
</script>
<div class="rounded-2xl border border-purple-100 bg-purple-50 p-4 max-w-sm">
    <div class="flex items-center gap-3">
        <form
            method="POST"
            action="?/like"
            use:enhance={() => {
                return async ({ result }) => {
                    if (result.type === 'success') {
                        liked = true;

                        if (result.data && !result.data.alreadyLiked) {
                            await refreshAll();
                        }
                    }
                };
            }}
        >
            <button
                type="submit"
                disabled={liked}
                aria-label={liked ? 'Already liked' : 'Like x3timer'}
                class="flex h-11 w-11 items-center justify-center rounded-full
                       bg-pink-100 text-rose-600 transition
                       hover:scale-110 hover:bg-pink-200
                       active:scale-95 disabled:cursor-default"
            >
                <Heart
                    size={22}
                    fill={liked ? 'currentColor' : 'none'}
                />
            </button>
        </form>

        <span class="text-2xl font-semibold tabular-nums text-gray-800">
            {count}
        </span>
        <span class="text-sm text-gray-500">likes</span>
    </div>

    {#if liked}
        <p class="mt-3 text-xs text-gray-500">
            Thanks for using x3timer!
        </p>
    {/if}
</div>