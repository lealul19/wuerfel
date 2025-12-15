<script>
    let { data } = $props();
</script>

<h1 class="text-3xl font-bold text-center text-blue-700 mt-8 mb-6">
    Load my books
</h1>

{#each data.books as book}
<article class="bg-white shadow-md rounded-2xl p-6 m-4 border border-gray-100 hover:shadow-lg transition-shadow duration-300">
    <h2 class="text-xl font-semibold text-gray-800 mb-2">{book.title}</h2>
    <p class="text-gray-600 leading-relaxed">{book.description}</p>
</article>
{/each}

<div class="my-6 flex justify-center items-center gap-6">
    {#if data.hasPrevious}
    <a
        href="?page={data.currentPage - 1}"
        class="px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-lg text-gray-800 font-medium transition-colors"
    >
        Previous
    </a>
    {/if}

    <span class="text-lg font-semibold text-gray-700">
        {data.currentPage}
    </span>

    {#if data.hasNext}
    <a
        href="?page={data.currentPage + 1}"
        class="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-white font-medium transition-colors"
    >
        Next
    </a>
    {/if}
</div>
