<script>
  import { onMount, onDestroy } from "svelte";

  let audio = null;
  let masterGain = null;
  let analyser = null;

  let canvas;
  let ctx;

  let voices = [
      { id: 1, freq: 220, type: "sine",     vol: 0.3, osc: null },
      { id: 2, freq: 330, type: "triangle", vol: 0.3, osc: null },
      { id: 3, freq: 440, type: "square",   vol: 0.3, osc: null }
  ];

  let masterVolume = 0.7;

  function initAudio() {
      if (!audio) {
          audio = new AudioContext();

          masterGain = audio.createGain();
          masterGain.gain.value = masterVolume;

          analyser = audio.createAnalyser();
          analyser.fftSize = 2048; // Higher resolution for multi-voice visualization
          analyser.smoothingTimeConstant = 0.7;

          masterGain.connect(analyser);
          analyser.connect(audio.destination);
      }
  }

  async function startVoice(v) {
      initAudio();

      if (audio.state === "suspended") {
          await audio.resume();
      }

      stopVoice(v);

      const osc = audio.createOscillator();
      const gain = audio.createGain();

      osc.type = v.type;
      osc.frequency.value = v.freq;
      gain.gain.value = v.vol;

      osc.connect(gain);
      gain.connect(masterGain);

      osc.start();

      v.osc = osc;
  }

  function stopVoice(v) {
      if (v.osc) {
          try { v.osc.stop(); } catch (e) {}
          v.osc = null;
      }
  }

  function stopAll() {
      voices.forEach(stopVoice);
  }

  function visualize() {
      if (!ctx) return;

      function draw() {
          requestAnimationFrame(draw);

          // Check if analyser exists
          if (!analyser) {
              ctx.fillStyle = "#1e1b4b";
              ctx.fillRect(0, 0, canvas.width, canvas.height);
              
              ctx.fillStyle = "rgba(251, 191, 36, 0.3)";
              ctx.font = "14px sans-serif";
              ctx.textAlign = "center";
              ctx.fillText("Visualizer Ready", canvas.width / 2, canvas.height / 2);
              return;
          }
          
          const buffer = new Uint8Array(analyser.frequencyBinCount);
          analyser.getByteFrequencyData(buffer);

          // Dark background
          ctx.fillStyle = "#1e1b4b";
          ctx.fillRect(0, 0, canvas.width, canvas.height);

          // Draw unified spectrum bars (consistent across all pages)
          const barCount = 256;
          const barWidth = canvas.width / barCount;

          for (let i = 0; i < barCount; i++) {
              const value = buffer[i] || 0;
              const barHeight = (value / 255) * canvas.height * 0.85;
              
              // Rainbow gradient: purple → blue → cyan → green → yellow
              const hue = (i / barCount) * 280 + 220;
              const saturation = 85;
              const lightness = Math.max(45, 65 * (value / 255));
              const alpha = Math.max(0.6, value / 255);
              
              ctx.fillStyle = `hsla(${hue}, ${saturation}%, ${lightness}%, ${alpha})`;
              
              // Draw bar with glow effect
              ctx.shadowBlur = 10;
              ctx.shadowColor = `hsl(${hue}, ${saturation}%, ${lightness}%)`;
              ctx.fillRect(
                  i * barWidth,
                  canvas.height - barHeight,
                  barWidth - 1,
                  barHeight
              );
              
              // Peak indicator for loud frequencies
              if (value > 200) {
                  ctx.fillStyle = "#fbbf24";
                  ctx.shadowColor = "#fbbf24";
                  ctx.fillRect(i * barWidth, canvas.height - barHeight - 4, barWidth - 1, 3);
              }
          }
          
          ctx.shadowBlur = 0;
      }

      draw();
  }

  $: if (masterGain) masterGain.gain.value = masterVolume;

  onMount(() => {
      ctx = canvas.getContext("2d");
      canvas.width = canvas.clientWidth;
      canvas.height = 200;
      
      // Initialize audio context immediately so visualizer works
      initAudio();
      visualize();
  });

  onDestroy(() => stopAll());
</script>

<div class="container">
  <!-- Hero -->
  <div class="hero">
    <h1 class="title">
      <span class="icon">🎛️</span>
      Advanced Multi-Voice Synth
    </h1>
    <p class="subtitle">Professional Polyphonic Synthesizer with Real-time Spectrum Analysis</p>
  </div>

  <!-- Stop All Button -->
  <button class="stop-all-btn" onclick={stopAll}>
    <svg class="icon-svg" viewBox="0 0 24 24" fill="none">
      <rect x="6" y="6" width="12" height="12" stroke="currentColor" stroke-width="2" rx="2"/>
    </svg>
    Stop All Voices
  </button>

  <!-- Master Volume -->
  <div class="master-card">
    <h2 class="section-title">
      <svg class="title-icon" viewBox="0 0 24 24" fill="none">
        <path d="M11 5L6 9H2v6h4l5 4V5z" stroke="currentColor" stroke-width="2"/>
        <path d="M19.07 4.93a10 10 0 010 14.14M15.54 8.46a5 5 0 010 7.07" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      </svg>
      Master Volume
    </h2>
    <div class="control-group">
      <input type="range" min="0" max="1" step="0.01" bind:value={masterVolume} class="premium-slider large" />
      <span class="value-display">{(masterVolume * 100).toFixed(0)}%</span>
    </div>
  </div>

  <!-- Voices -->
  <div class="voices-grid">
    {#each voices as v, i}
      <div class="voice-card" style="animation-delay: {i * 0.1}s">
        <div class="voice-header">
          <h3 class="voice-title">
            <span class="voice-number">{v.id}</span>
            Voice {v.id}
          </h3>
          <div class="voice-indicator {v.osc ? 'active' : ''}"></div>
        </div>

        <div class="control-group">
          <label class="control-label">
            <svg class="label-icon" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="3" stroke="currentColor" stroke-width="2"/>
            </svg>
            Waveform
          </label>
          <select bind:value={v.type} class="premium-select">
            <option value="sine">Sine</option>
            <option value="square">Square</option>
            <option value="sawtooth">Sawtooth</option>
            <option value="triangle">Triangle</option>
          </select>
        </div>

        <div class="control-group">
          <label class="control-label">
            <svg class="label-icon" viewBox="0 0 24 24" fill="none">
              <path d="M12 4v16m-8-8h16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
            Frequency: <span class="value">{v.freq} Hz</span>
          </label>
          <input type="range" min="100" max="1200" bind:value={v.freq}
            oninput={() => v.osc && (v.osc.frequency.value = v.freq)}
            class="premium-slider" />
        </div>

        <div class="control-group">
          <label class="control-label">
            <svg class="label-icon" viewBox="0 0 24 24" fill="none">
              <path d="M11 5L6 9H2v6h4l5 4V5z" stroke="currentColor" stroke-width="2"/>
            </svg>
            Volume: <span class="value">{(v.vol * 100).toFixed(0)}%</span>
          </label>
          <input type="range" min="0" max="1" step="0.01" bind:value={v.vol}
            class="premium-slider" />
        </div>

        <div class="button-group">
          <button class="start-btn" onclick={() => startVoice(v)}>
            <svg class="btn-icon" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z"/>
            </svg>
            Start
          </button>
          <button class="stop-btn" onclick={() => stopVoice(v)}>
            <svg class="btn-icon" viewBox="0 0 24 24" fill="currentColor">
              <rect x="6" y="6" width="12" height="12" rx="2"/>
            </svg>
            Stop
          </button>
        </div>
      </div>
    {/each}
  </div>

  <!-- Visualizer -->
  <div class="visualizer-section">
    <h2 class="section-title">
      <svg class="title-icon" viewBox="0 0 24 24" fill="none">
        <path d="M3 3v18h18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        <path d="M6 15l3-6 3 6 3-9 3 3" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      Spectrum Analyzer
    </h2>
    <canvas bind:this={canvas} class="visualizer-canvas"></canvas>
  </div>
</div>

<style>
  .container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 2rem;
  }

  .hero {
    text-align: center;
    margin-bottom: 2.5rem;
    animation: fadeIn 0.8s ease;
  }

  .title {
    font-size: 2.75rem;
    font-weight: 800;
    color: white;
    margin-bottom: 0.5rem;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 1rem;
  }

  .icon {
    font-size: 3rem;
    animation: bounce 2s infinite;
  }

  .subtitle {
    font-size: 1.125rem;
    color: rgba(255, 255, 255, 0.85);
    font-weight: 500;
  }

  .stop-all-btn {
    width: 100%;
    padding: 1rem 2rem;
    background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
    color: white;
    border: none;
    border-radius: 12px;
    font-size: 1.125rem;
    font-weight: 700;
    cursor: pointer;
    margin-bottom: 2rem;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.75rem;
    transition: all 0.3s ease;
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  }

  .stop-all-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 15px -3px rgba(239, 68, 68, 0.5);
  }

  .icon-svg {
    width: 24px;
    height: 24px;
  }

  .master-card {
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(20px);
    border: 1px solid rgba(255, 255, 255, 0.2);
    border-radius: 16px;
    padding: 2rem;
    margin-bottom: 2rem;
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  }

  .section-title {
    font-size: 1.5rem;
    font-weight: 700;
    color: white;
    margin-bottom: 1.5rem;
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }

  .title-icon {
    width: 28px;
    height: 28px;
    color: #fbbf24;
  }

  .voices-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
    gap: 1.5rem;
    margin-bottom: 2rem;
  }

  .voice-card {
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(20px);
    border: 1px solid rgba(255, 255, 255, 0.2);
    border-radius: 16px;
    padding: 1.5rem;
    animation: slideUp 0.6s ease forwards;
    opacity: 0;
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  }

  .voice-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 1.5rem;
  }

  .voice-title {
    font-size: 1.25rem;
    font-weight: 700;
    color: white;
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }

  .voice-number {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 32px;
    height: 32px;
    background: linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%);
    border-radius: 50%;
    font-size: 1rem;
    font-weight: 800;
    color: #1e1b4b;
  }

  .voice-indicator {
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: #6b7280;
    transition: all 0.3s ease;
  }

  .voice-indicator.active {
    background: #22c55e;
    box-shadow: 0 0 20px #22c55e;
    animation: pulse 1.5s infinite;
  }

  .control-group {
    margin-bottom: 1.25rem;
  }

  .control-label {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    color: rgba(255, 255, 255, 0.9);
    font-weight: 600;
    margin-bottom: 0.5rem;
    font-size: 0.9375rem;
  }

  .label-icon {
    width: 16px;
    height: 16px;
    color: #fbbf24;
  }

  .value {
    color: #fbbf24;
    margin-left: auto;
  }

  .value-display {
    color: #fbbf24;
    font-weight: 700;
    font-size: 1.25rem;
    margin-left: 1rem;
  }

  .premium-select {
    width: 100%;
    padding: 0.625rem 0.875rem;
    background: rgba(255, 255, 255, 0.1);
    border: 1px solid rgba(255, 255, 255, 0.2);
    border-radius: 8px;
    color: white;
    font-size: 0.9375rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;
  }

  .premium-select:hover {
    background: rgba(255, 255, 255, 0.15);
    border-color: #fbbf24;
  }

  .premium-select:focus {
    outline: none;
    border-color: #fbbf24;
    box-shadow: 0 0 0 3px rgba(251, 191, 36, 0.2);
  }

  .premium-slider {
    width: 100%;
    height: 6px;
    border-radius: 10px;
    background: rgba(255, 255, 255, 0.2);
    outline: none;
    -webkit-appearance: none;
  }

  .premium-slider.large {
    height: 8px;
  }

  .premium-slider::-webkit-slider-thumb {
    -webkit-appearance: none;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background: linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%);
    cursor: pointer;
    box-shadow: 0 2px 8px rgba(251, 191, 36, 0.5);
    transition: transform 0.2s ease;
  }

  .premium-slider::-webkit-slider-thumb:hover {
    transform: scale(1.2);
  }

  .premium-slider::-moz-range-thumb {
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background: linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%);
    cursor: pointer;
    border: none;
    box-shadow: 0 2px 8px rgba(251, 191, 36, 0.5);
  }

  .button-group {
    display: flex;
    gap: 0.75rem;
    margin-top: 1.5rem;
  }

  .start-btn, .stop-btn {
    flex: 1;
    padding: 0.75rem 1rem;
    border: none;
    border-radius: 10px;
    font-weight: 600;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    transition: all 0.3s ease;
  }

  .start-btn {
    background: linear-gradient(135deg, #22c55e 0%, #16a34a 100%);
    color: white;
  }

  .start-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(34, 197, 94, 0.4);
  }

  .stop-btn {
    background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
    color: white;
  }

  .stop-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(239, 68, 68, 0.4);
  }

  .btn-icon {
    width: 18px;
    height: 18px;
  }

  .visualizer-section {
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(20px);
    border: 1px solid rgba(255, 255, 255, 0.2);
    border-radius: 16px;
    padding: 2rem;
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  }

  .visualizer-canvas {
    width: 100%;
    height: 200px;
    border-radius: 12px;
    background: #1e1b4b;
    box-shadow: inset 0 2px 8px rgba(0, 0, 0, 0.3);
    border: 1px solid rgba(251, 191, 36, 0.2);
  }

  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(-20px); }
    to { opacity: 1; transform: translateY(0); }
  }

  @keyframes slideUp {
    to { opacity: 1; transform: translateY(0); }
  }

  @keyframes bounce {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-10px); }
  }

  @keyframes pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.5; }
  }

  @media (max-width: 768px) {
    .title {
      font-size: 2rem;
    }
    
    .voices-grid {
      grid-template-columns: 1fr;
    }
  }
</style>
