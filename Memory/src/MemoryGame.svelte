<script>
  import { memory } from './lib/engine.svelte.js'; // ✔️ wichtig: richtiger Pfad!

  let board = memory.board;
  let status = memory.status;
  let round = memory.round;

  function clickCard(card) {
    memory.turnCard(card);
    board = memory.board;
    status = memory.status;
    round = memory.round;
  }

  function resetGame() {
    memory.reset();
    board = memory.board;
    status = memory.status;
    round = memory.round;
  }
</script>

<style>
  .grid {
    display: grid;
    grid-template-columns: repeat(4, 80px);
    gap: 10px;
    justify-content: center;
    margin-top: 20px;
  }
  .card {
    width: 80px;
    height: 80px;
    font-size: 2rem;
    text-align: center;
    line-height: 80px;
    background-color: #ccc;
    border-radius: 10px;
    cursor: pointer;
    user-select: none;
  }
  .card.open {
    background-color: #fff;
  }
  .status {
    margin-top: 20px;
    text-align: center;
  }
  button {
    margin: 20px auto;
    display: block;
    padding: 10px 20px;
  }
</style>

<main>
  <h1 style="text-align: center;">🧠 Memory Spiel</h1>
  <div class="grid">
    {#each board as row}
      {#each row as card}
        <div class="card {card.open ? 'open' : ''}" on:click={() => clickCard(card)}>
          {#if card.open}
            {card.info}
          {/if}
        </div>
      {/each}
    {/each}
  </div>

  <div class="status">
    <p>Status: {status} | Runden: {round}</p>
  </div>

  <button on:click={resetGame}>🔁 Neustarten</button>
</main>
