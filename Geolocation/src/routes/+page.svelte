<script>
  let info = "";

  async function showPosition(pos) {
    const lat = pos.coords.latitude;
    const lon = pos.coords.longitude;

    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`
      );
      const data = await res.json();

      info = `
      Standort: ${data.display_name}
      (Genauigkeit: ${pos.coords.accuracy.toFixed(1)} m)
      `;
    } catch (err) {
      info = "Fehler beim Laden der Adresse: " + err.message;
    }
  }

  function showError(err) {
    info = "Fehler: " + err.message;
  }

  function getLocation() {
    if (!navigator.geolocation) {
      info = "Geolocation wird nicht unterstützt.";
      return;
    }
    navigator.geolocation.getCurrentPosition(showPosition, showError);
  }
</script>

<main>
  <h1>Mein Standort</h1>
  <button on:click={getLocation}>Standort anzeigen</button>
  <p>{info}</p>
</main>

<style>
  body {
    margin: 0;
    font-family: sans-serif;
    background: #fff7f0;
  }

  main {
    max-width: 420px;
    margin: 2rem auto;
    padding: 1.5rem;
    border: 1px solid #ffa94d;
    border-radius: 8px;
    background: #fff;
    text-align: center;
  }

  h1 {
    margin: 0 0 1rem 0;
    color: #d9480f;
    font-size: 1.3rem;
  }

  button {
    background: #ff922b;
    color: white;
    border: none;
    border-radius: 4px;
    padding: 0.6rem 1.2rem;
    cursor: pointer;
    font-size: 0.95rem;
  }

  button:hover {
    background: #f76707;
  }

  p {
    margin-top: 1rem;
    text-align: left;
    font-size: 0.95rem;
    line-height: 1.4;
  }
</style>
