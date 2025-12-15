<script>
    import { flip } from "svelte/animate";

    let listA = $state([1, 2, 3]);
    let listB = $state([4]);

    function startFromA(item, event) {
        event.dataTransfer.setData("text/plain", item);
    }

    function startFromB(item, event) {
        event.dataTransfer.setData("text/plain", item);
    }

    function dragOver(event) {
        event.preventDefault();
    }

    function dropToB(event) {
        let item = event.dataTransfer.getData("text/plain");
        listA = listA.filter(i => i != item);
        listB.push(item);
    }

    function dropToA(event) {
        let item = event.dataTransfer.getData("text/plain");
        listB = listB.filter(i => i != item);
        listA.push(item);
    }
</script>

<h1 class="text-center text-xl font-bold mt-8">We learn how to drag and drop!</h1>

<main class="p-32 w-full bg-gray-500 h-[500px] flex justify-between items-center">
    <!-- svelte-ignore a11y_no_static_element_interactions -->
    <section class="bg-white h-[350px] w-[200px] space-y-2" ondragover={dragOver} ondrop={dropToA}>
        {#each listA as item (item)}
            <article ondragstart={(event) => startFromA(item, event)} class="p-4 bg-red-400" draggable="true" animate:flip>{item}</article>
        {/each}
    </section>

    <!-- svelte-ignore a11y_no_static_element_interactions -->
    <section class="bg-white h-[350px] w-[200px] space-y-2" ondragover={dragOver} ondrop={dropToB}>
        {#each listB as item (item)}
            <article ondragstart={(event) => startFromB(item, event)} class="p-4 bg-pink-400" draggable="true" animate:flip>{item}</article>
        {/each}
    </section>
</main>
