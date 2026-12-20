
<script lang="ts">
    import type { PageProps } from "../$types";
    import x3icon from "#lib/assets/x3icon.jpg";
    let { data }: PageProps = $props();

    const formattedData = $derived(
        data.result.map((notification) => {
            const createdAt = new Date(notification.created_at);

            const formattedDate = new Intl.DateTimeFormat("en-US", {
                dateStyle: "medium",
                timeStyle: "short",
                timeZone: "Asia/Tokyo"
            }).format(createdAt);

            return {
                ...notification,
                created_at: formattedDate
            };
        })
    );
</script>

<div class="px-6">
    <h1 class="text-2xl py-6">Notifications</h1>
    <img src={x3icon} alt="x3icon" class="h-[5rem] w-[5rem]"/>

    <ul>
        {#each formattedData as notification (notification.id)}
            <li>
                <div class="pb-3">
                    <h2 class="text-lg font-bold">{notification.title}</h2>
                    <p>{notification.content}</p>
                    <p class="text-left">{notification.created_at}</p>
                </div>
            </li>
        {/each}
    </ul>
</div>

