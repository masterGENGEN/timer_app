
<script lang="ts">
    import Hourglass from '@lucide/svelte/icons/hourglass';
    import Settings from '@lucide/svelte/icons/settings';

    const tools = [
        {
            name: 'Timer',
            description: '3× speed countdown',
            href: '/timer',
            icon: Hourglass,
            color: 'text-violet-600',
            bg: 'bg-violet-50'
        }
    ];
</script>

<div class="mx-auto grid w-full max-w-md grid-cols-2 gap-4 fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
    {#each tools as tool}
        <a
            href={tool.href}
            class="group flex flex-col gap-4 rounded-2xl border border-gray-200
                   bg-white p-5 text-gray-900 transition
                   hover:border-violet-300 hover:shadow-md
                   active:scale-95"
        >
            <div class={`flex size-14 items-center justify-center rounded-xl ${tool.bg} ${tool.color}`}>
                <tool.icon size={32} strokeWidth={1.6} />
            </div>

            <div>
                <h2 class="font-semibold">{tool.name}</h2>
                <p class="mt-1 text-xs text-gray-400">
                    {tool.description}
                </p>
            </div>
        </a>
    {/each}
</div>