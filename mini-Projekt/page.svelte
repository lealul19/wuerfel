<script>
    let flagUrl = '';
  
    // Fetch the Albanian flag from an API
    async function fetchFlag() {
      try {
        const response = await fetch('https://restcountries.com/v3.1/name/albania');
        const data = await response.json();
        flagUrl = data[0].flags.svg;
        console.log('Flag URL:', flagUrl);  // Überprüfe, ob die URL korrekt geladen wird
      } catch (error) {
        console.error('Fehler beim Abrufen der Flagge:', error);}
      }
    
  
  // Fetch the flag when the component is mounted
  fetchFlag();
</script>

<main>
  <h1>Albanian Flag</h1>
  {#if flagUrl}
    <img src={flagUrl} alt="Albanian flag" width="300">
  {:else}
    <p>Lade die Flagge...</p> <!-- Fallback-Text, falls noch keine Flagge geladen ist -->
  {/if}
</main>

<style>
  main {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 100vh;
    font-family: sans-serif;
  }

  img {
    border: 2px solid black;
    border-radius: 10px;
  }

  h1 {
    margin-bottom: 20px;
  }
</style>