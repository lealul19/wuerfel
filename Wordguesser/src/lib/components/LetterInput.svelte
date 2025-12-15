<script>
    let {letter = $bindable()} = $props()
</script>

<input type="text" class="p-4 text-5xl w-20"
    maxlength="1" bind:value={letter}
    >