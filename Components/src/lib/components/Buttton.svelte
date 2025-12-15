<script>
    let{children, onclick}= $props();
</script>

<button class="border shadow-xl p-2 rounded-xl hover:cursor-pointer" onclick={onclick}>
{@render children()}
</button>


