<script>
	const { title, WatchFunction } = $props();
</script>

<button
	class="cursor-pointer rounded border border-blue-500 bg-blue-700 p-2 hover:bg-blue-600"
	onclick={WatchFunction}
> 
	{title}
</button>