<script>
	import { COLOR } from "$env/static/private";

    let inputName = "";
    let inputColor = "#ffffff";
    let inputCountry = "";
    let submitted = false;
    let flagUrl = "";
  
    async function saveInfos() {
      if (!inputName || !inputColor || !inputCountry) return;
  
 
      flagUrl = await getFlagUrl(inputCountry);
      submitted = true;
    }
  
    async function getFlagUrl(country) {
      try {
        const res = await fetch(`https://restcountries.com/v3.1/name/${country}?fullText=true`);
        const data = await res.json();
        return data[0]?.flags?.svg || "";
      } catch (e) {
        console.error("Fehler bei Flaggen-Abfrage:", e);
        return "";
      }
    }
  </script>
  
  {#if !submitted}
  <main class="flex h-screen items-center justify-center p-12">
    <div class="flex flex-col gap-8 w-80">
  
      <div class="flex flex-col">
        <label for="name">What's your name?</label>
        <input id="name" type="text" bind:value={inputName} class="border p-2" />
      </div>
  
      <div class="flex flex-col">
        <label for="color">What is your favourite color?</label>
        <div class="flex items-center gap-2">
          <input id="color" type="color" bind:value={inputColor} class="w-10 h-10 p-0 border" />
          <span>{inputColor}</span>
        </div>
      </div>
  
      <div class="flex flex-col">
        <label for="country">Where are you from?</label>
        <input id="country" type="text" bind:value={inputCountry} class="border p-2" />
      </div>
  
      <button
        class="bg-blue-500 p-3 text-white rounded hover:bg-blue-600 transition"
        on:click={saveInfos}>
        Send
      </button>
    </div>
  </main>
  {:else}
  <main class="flex h-screen items-center justify-center" style="background-color:{inputColor}">
    <div class="text-center">
      <h1 class="text-5xl mb-6 flex items-center justify-center gap-4">
        Welcome {inputName}!
        {#if flagUrl}
          <img src={flagUrl} alt="flag" class="w-12 h-8 rounded shadow" />
        {/if}
      </h1>
    </div>
  </main>
  {/if}





