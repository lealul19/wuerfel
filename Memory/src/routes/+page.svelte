<script>
    import { memory } from '$lib/engine.svelte.js';
    import { onMount } from 'svelte';
  
    let board = memory.board;
    let status = memory.status;
    let round = memory.round;
    let timer = 0;
    let interval;
    let showWinAnimation = false;
  
    function clickCard(card) {
      memory.turnCard(card);
      board = memory.board;
      status = memory.status;
      round = memory.round;
  
      if (status === 'WON') {
        showWinAnimation = true;
        clearInterval(interval);
      } else if (status !== 'PLAYING') {
        clearInterval(interval);
      }
    }
  
    function resetGame() {
      memory.reset();
      board = memory.board;
      status = memory.status;
      round = memory.round;
      timer = 0;
      showWinAnimation = false;
      clearInterval(interval);
      interval = setInterval(() => timer++, 1000);
    }
  
    onMount(() => {
      interval = setInterval(() => timer++, 1000);
    });
  </script>
  
  <style>
    :global(body) {
      margin: 0;
      font-family: 'Segoe UI', sans-serif;
      background: linear-gradient(to right, #e0eafc, #cfdef3);
      color: #333;
    }
  
    header {
      background-color: #4a90e2;
      color: white;
      padding: 20px;
      text-align: center;
      box-shadow: 0 4px 8px rgba(0,0,0,0.1);
    }
  
    header h1 {
      margin: 0;
      font-size: 2.2rem;
    }
  
    .header-controls {
      margin-top: 10px;
    }
  
    .header-controls button {
      background-color: white;
      color: #4a90e2;
      border: none;
      padding: 8px 16px;
      border-radius: 6px;
      cursor: pointer;
      font-weight: bold;
      transition: background-color 0.3s;
    }
  
    .header-controls button:hover {
      background-color: #f0f0f0;
    }
  
    .info {
      text-align: center;
      margin-top: 10px;
      font-size: 1.1rem;
    }
  
    .grid {
      display: grid;
      grid-template-columns: repeat(4, 100px);
      gap: 15px;
      justify-content: center;
      margin: 40px auto;
    }
  
    button.card {
      all: unset;
      width: 100px;
      height: 100px;
      font-size: 2rem;
      display: flex;
      align-items: center;
      justify-content: center;
      background-color: #fff;
      border: 2px solid #4a90e2;
      border-radius: 10px;
      cursor: pointer;
      transition: transform 0.3s, background-color 0.3s;
      transform-style: preserve-3d;
      perspective: 600px;
      box-shadow: 0 4px 8px rgba(0,0,0,0.2);
    }
  
    button.card:hover {
      background-color: #f5faff;
      transform: scale(1.05);
    }
  
    button.card.open {
      background-color: #e1f5fe;
      transform: rotateY(180deg);
    }
  
    .win-animation {
      position: fixed;
      top: 0;
      left: 0;
      width: 100vw;
      height: 100vh;
      background: rgba(0, 200, 100, 0.9);
      color: white;
      font-size: 3rem;
      font-weight: bold;
      display: flex;
      align-items: center;
      justify-content: center;
      animation: fadeIn 1s ease-in-out forwards;
      z-index: 9999;
    }
  
    @keyframes fadeIn {
      0% { opacity: 0; transform: scale(0.5); }
      100% { opacity: 1; transform: scale(1); }
    }
  </style>
  
  <main>
    <header>
      <h1>🧠 MEMORY SPIEL</h1>
      <div class="header-controls">
        <button on:click={resetGame}>🔁 Spiel neustarten</button>
      </div>
    </header>
  
    <div class="info">
      <p>Status: {status} | Runden: {round} | Zeit: {timer}s</p>
    </div>
  
    <div class="grid">
      {#each board as row}
        {#each row as card}
          <button class="card {card.open ? 'open' : ''}" on:click={() => clickCard(card)}>
            {#if card.open}
              {card.info}
            {/if}
          </button>
        {/each}
      {/each}
    </div>
  
    {#if showWinAnimation}
      <div class="win-animation">
        🎉 Du hast gewonnen! 🎉
      </div>
    {/if}
  </main>
  