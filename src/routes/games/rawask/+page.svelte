<script lang="ts">
    import AllowUp from "@lucide/svelte/icons/square-arrow-up-right-exit";
    let yourLanguage=$state<string>("Japanese")
    let foreignLanguage=$state<string>("English")
    type PromptType = {
        yourLanguage: "in English",
        foreignLanguage: string
    }
    function prompt(){

    }
</script>
<div class="p-4">
    <h1 class="text-2xl">Raw Ask</h1>
    <p>this is raw ask!</p>
    <div class="flex flex-col">
        <label>
            Your Language:
            <input type="text" />
        </label>
        <label>
            foreign Language:
            <input type="text" />
        </label>
        <p class="text-gray-400 py-4"><span class="text-lg">こんにちは</span>in English</p>
        <AllowUp size={20} />
    </div>
</div>
