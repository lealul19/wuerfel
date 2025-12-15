 
<script>
    let {children, show= $bindable()} = $props();
</script>
 
{#if show}
 
<div class="">
    <div>
        {@render children()}
        <button class="border p-2 rounded" onclick={()=> show=false}>
            Close
        </button>
    </div>
</div>
 
{/if}