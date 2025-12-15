<script>
	import { enhance } from '$app/forms';

    let {form} = $props();
    
</script>


<h1 class="text-center text-5xl font-bold my-32">Contact Page</h1>

<form action="?/contact" method="POST" class="max-w-lg mx-auto flex flex-col gap-4 bg-white p-8 rounded-2xl shadow-lg" use:enhance>

    <div class="flex flex-col gap-2">
        <label for="name" class="text-lg font-medium">Name</label>
        <input type="text" id="name" name="name" class="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500">
    </div>

    <div class="flex flex-col gap-2">
        <label for="message" class="text-lg font-medium">Message</label>
        <textarea name="message" id="message" rows="5" class="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"></textarea>
    </div>

    <div>
        <button type="submit" class="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">Send Message</button>
        
    </div>


 {#if form}
    {#if form.success}
    <div class="bg-green-100 p-2">Thank you for your message</div>
    {:else}
    <div class="bg-red-200 p-2">Error: {form.error}</div>
    {/if}
    {/if}

</form>
