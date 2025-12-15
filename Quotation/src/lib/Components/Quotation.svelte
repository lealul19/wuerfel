<script>
	let { children, author } = $props();
	let quote = $state();

	async function paste() {
		quote.innerText = await navigator.clipboard.readText();
	}

	async function copy() {
		await navigator.clipboard.writeText(quote?.innerText || 'No quote available');
	}

	async function share() {
		await navigator.share({
			title: author,
			text: quote?.innerText || 'No quote available'
		});
	}
</script>

<div class="flex gap-2 ml-4 mt-4">
	<button
		class="px-3 py-1 border border-orange-400 rounded-md text-sm text-orange-700 bg-orange-50 hover:bg-orange-100 transition-colors"
		on:click={paste}>
		Paste
	</button>
	<button
		class="px-3 py-1 border border-orange-400 rounded-md text-sm text-orange-700 bg-orange-50 hover:bg-orange-100 transition-colors"
		on:click={copy}>
		Copy
	</button>
	<button
		class="px-3 py-1 border border-orange-400 rounded-md text-sm text-orange-700 bg-orange-50 hover:bg-orange-100 transition-colors"
		on:click={share}>
		Share
	</button>
</div>

<blockquote
	bind:this={quote}
	class="inline-block ml-4 my-4 border-l-4 border-yellow-600 p-4 bg-yellow-50 text-yellow-900 italic rounded-md shadow-sm">
	“{@render children()}”
</blockquote>

<p class="ml-4 text-sm text-yellow-700">
	<cite>— {author}</cite>
</p>


