<script>
    const {data} = $props();

    let books = $state(data.books);
    let lastCursor=$state(data.lastCursor);

    async function loadMore(){
        const response = await fetch (`/api/books?last=${lastCursor}`);
        const result = await response.json();

        lastCursor = result.lastCursor;
        books = [...books, ...result.books];
        
    }
</script>


<h1 class="text-4xl text-center my-8">Dynamische Pagination</h1>
 
<section class="flex flex-col gap-2 px-8">
    
    
    {#each books as book}
    <article class="text-sm border border-black p-2">
        <h2>{book.title} </h2>
        <p>{book.description}</p>
    </article>
  {/each}
 </section>

 <button class="bg-black text-white p-2 mx-auto my-4 block cursor-pointer" onclick={loadMore}>
Load More
 </button>