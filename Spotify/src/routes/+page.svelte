<script>
	let artist = "";
	let tracks = [];

	async function search() {
		if (!artist) return;

		const res = await fetch(`/api/search?artist=${artist}`);
		const data = await res.json();

		tracks = data;
	}
</script>

<!-- NAVIGATION -->
<div class="w-full bg-black/60 backdrop-blur-md border-b border-white/10 p-6 flex items-center gap-4">
	<input
		bind:value={artist}
		placeholder="Search artist..."
		class="flex-1 px-4 py-3 rounded-xl bg-zinc-900 border border-zinc-700 text-white 
		placeholder-zinc-400 focus:ring-2 focus:ring-green-500 outline-none"
	/>
	<button
		on:click={search}
		class="px-6 py-3 bg-green-500 hover:bg-green-400 text-black font-semibold rounded-xl transition"
	>
		Search
	</button>
</div>

<!-- CONTENT -->
<div class="p-6 text-white">

	{#if tracks.length === 0}
		<p class="text-zinc-400">No tracks yet...</p>
	{:else}

		<!-- BLACK BOLD TOP TRACKS BOX -->
		<div class="bg-black text-white font-extrabold text-2xl px-6 py-4 rounded-xl mb-6 
		shadow-lg border border-zinc-700 flex items-center gap-3">
			🎧 Top Tracks
		</div>

		<!-- TRACK LIST -->
		<div class="space-y-4">
			{#each tracks as t}
				<div class="flex gap-4 items-center bg-zinc-900 p-4 rounded-xl hover:bg-zinc-800 
				transition shadow-md">

					<!-- COVER IMAGE -->
					<img src={t.albumCover} width="80" class="rounded-lg shadow-lg" />

					<!-- TRACK INFO -->
					<div class="flex-1">
						<h3 class="text-lg font-semibold">{t.name}</h3>

						{#if t.preview}
							<audio controls src={t.preview} class="mt-2 w-full"></audio>
						{:else}
							<p class="text-zinc-500 text-sm mt-2">No preview available</p>
						{/if}
					</div>

				</div>
			{/each}
		</div>

	{/if}

</div>
