<script>
	import { enhance } from '$app/forms';
	let { form } = $props();
</script>

<h1 class="text-center text-4xl font-bold my-10">Party Einladung</h1>

<form method="POST" action="?/invite" use:enhance class="max-w-xl mx-auto bg-white shadow p-8 rounded-xl flex flex-col gap-4">


	<div>
		<label for="guests" class="font-medium">Gäste </label>
		<input type="text" id="guests" name="guests" 
			class="w-full border px-4 py-2 rounded-lg" />
	</div>


	<div>
		<label for="emails" class="font-medium">E-Mail-Adressen </label>
		<input type="text" id="emails" name="emails" 
			class="w-full border px-4 py-2 rounded-lg" />
	</div>

        
	<div>
		<label for="title" class="font-medium">Titel der Einladung</label>
		<input type="text" id="title" name="title" required class="w-full border px-4 py-2 rounded-lg" />
	</div>


	<div>
		<label for="date" class="font-medium">Datum</label>
		<input type="date" id="date" name="date" required class="w-full border px-4 py-2 rounded-lg" />
	</div>


	<div>
		<label for="location" class="font-medium">Ort</label>
		<input type="text" id="location" name="location" required class="w-full border px-4 py-2 rounded-lg" />
	</div>


	<div>
		<label for="message" class="font-medium">Nachricht</label>
		<textarea id="message" name="message"  required class="w-full border px-4 py-2 rounded-lg"></textarea>
	</div>


	<button type="submit" class="bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700">
		Send
	</button>


	{#if form}
		{#if form.success}
			<div class="bg-green-100 p-2 mt-4">Einladungen wurden erfolgreich gesendet!</div>
		{:else}
			<div class="bg-red-200 p-2 mt-4">Fehler: {form.error}</div>
		{/if}
	{/if}

</form>
