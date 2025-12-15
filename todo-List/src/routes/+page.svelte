<script>
    import { slide } from "svelte/transition";

let tasks = $state([]);
let newTask= $state('');
let newCategory= $state('');
let counter = $derived(tasks.length);

function addTask(){
    tasks.push({
       task: newTask,
    category: newCategory,

});
    newTask='';
    newCategory='';
}
function deleteTask(task){
    tasks = tasks.filter(t => t.task !== task);
}
</script>

<main>
    
    <div class="left">
<h1>Tea's To-Dos</h1>
<p>Enter a new Task</p>
<input type="text" placeholder="New Task" bind:value={newTask}/>
<select bind:value={newCategory}> 
    <option value="work">Work</option>
    <option value="home">Home</option>
    <option value="school">School</option>
</select>
<button onclick={addTask}>Add Task</button>
    </div>

<div class="right">
    <h2>{counter}Tasks</h2>


<ul>
    {#each tasks as object (object.task)}
        <!-- svelte-ignore a11y_click_events_have_key_events -->
        <!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
        <li onclick={() => deleteTask(object.task)} transition:slide>
            <h3> {object.task}</h3>
            <p>{object.category}</p>
            {object.task} - {object.category}

        </li>
    {/each}
</ul>
</div>

</main>

<style> 
    main{
        display: flex;
        align-items: flex-start;
        justify-content: center;

    }
    .left{
        width: 30%;
        background-color: rgb(186, 108, 175);
        height: 100vh;
        padding: 20px;
    }
    .right{
        width: 70%;
        padding: 20px;
    }

    h3 {
        margin: 0px;

    }
    ul{
        list-style-type: none;
        display: flex;
        gap: 5px;
        margin: 0px;
        padding: 0px;
    }

    li {
        border: 1px solid black;
        background-color: rgb(161, 130, 214);
        padding: 10px;
        width: 100%;
    }

    li p{ 
        margin: 0;
    }
</style>