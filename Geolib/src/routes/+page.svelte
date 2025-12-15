<script>
    import { getDistance } from 'geolib';
  
    let output = "Klicke auf „Standort anzeigen“.";
    const GEOAPIFY_KEY = "d2ede1d67a584abaa3b30d69ba25c563";
    const TIRANA = { latitude: 41.3275, longitude: 19.8187 };
  
    function showPosition(pos) {
      const { latitude, longitude } = pos.coords;
      const distKm = (getDistance({ latitude, longitude }, TIRANA) / 1000).toFixed(2);
      output = `Breite: ${latitude}\nLänge : ${longitude}\nEntfernung nach Tirana: ${distKm} km`;
      getAddress(latitude, longitude);
    }
  
    function showError(err) {
      output = "Fehler: " + err.message;
    }
  
    async function getAddress(lat, lon) {
      try {
        const res = await fetch(`https://api.geoapify.com/v1/geocode/reverse?lat=${lat}&lon=${lon}&format=json&limit=1&apiKey=${GEOAPIFY_KEY}`);
        const data = await res.json();
        const r = data.results[0];
        output += `\nLand: ${r.country}\nAdresse: ${r.formatted}`;
      } catch {
        output += `\nAdresse: nicht gefunden`;
      }
    }
  
    function getLocation() {
      if (!navigator.geolocation) {
        output = "Geolocation nicht verfügbar.";
        return;
      }
      navigator.geolocation.getCurrentPosition(showPosition, showError, {
        enableHighAccuracy: true,
        timeout: 10000
      });
    }
  </script>
  
  <main>
    <h1> Standort</h1>
    <button on:click={getLocation}>Standort anzeigen</button>
    <div class="output">{output}</div>
  </main>
  
  <style>
    main {
      font-family: sans-serif;
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 2rem;
      gap: 1rem;
      background: #fff0f5;
      min-height: 100vh;
      color: #880e4f;
    }
  
    h1 {
      margin: 0;
      font-size: 1.8rem;
    }
  
    button {
      padding: 0.6rem 1.2rem;
      background: #ec407a;
      color: #fff;
      border: none;
      border-radius: 6px;
      cursor: pointer;
      font-size: 1rem;
      font-weight: bold;
      transition: background 0.3s ease;
    }
  
    button:hover {
      background: #d81b60;
    }
  
    .output {
      background: #fce4ec;
      padding: 1rem;
      border-radius: 6px;
      min-width: 260px;
      white-space: pre-line;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
    }
  </style>
  