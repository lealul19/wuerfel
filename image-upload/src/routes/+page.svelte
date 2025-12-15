<script>
 
    import { enhance } from "$app/forms";
    let {form} = $props();
 
</script>
<main class="h-screen bg-blue-400 flex items-center justify-center ">
 
    <div class="bg-white rounded-2xl p-16">
        <h1>Image Upload</h1>
 
        <form action="?/upload" method="POST" use:enhance  enctype="multipart/form-data">
         
 
            <input type="file" name="image" class="border border-black">
            <button type="submit" class="border border-black">
                Upload my image
            </button>
       
        </form>
 
       
 
 
            {#if form}
            <img src="{form.uploaded}" alt="uploaded"/>
 
            {/if}
     
 
 
    </div>
 
</main>