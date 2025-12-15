<script>
  import { onMount, onDestroy } from "svelte";

  let audio = null;
  let osc = null;
  let gainNode = null;
  let analyser = null;

  let frequency = 440;
  let volume = 0.3;
  let type = "sine";

  let canvas;
  let ctx;
  let isPlaying = false;

  function initAudio() {
    if (!audio) {
      audio = new AudioContext();
      gainNode = audio.createGain();
      gainNode.gain.value = volume;

      analyser = audio.createAnalyser();
      analyser.fftSize = 2048; // Higher resolution for better tone visualization
      analyser.smoothingTimeConstant = 0.75;

      gainNode.connect(analyser);
      analyser.connect(audio.destination);
    }
  }

  async function play() {
    initAudio();

    if (audio.state === "suspended") {
      await audio.resume();
    }

    stop();

    osc = audio.createOscillator();
    osc.type = type;
    osc.frequency.value = frequency;

    gainNode.gain.setValueAtTime(volume, audio.currentTime);

    osc.connect(gainNode);
    osc.start();
    isPlaying = true;

    osc.onended = () => {
      osc = null;
      isPlaying = false;
    };
  }

  function stop() {
    if (!osc) return;
    try {
      osc.stop();
    } catch (e) {}
    osc = null;
    isPlaying = false;
  }

  function draw() {
    if (!ctx) return;

    function render() {
      requestAnimationFrame(render);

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
        ctx.fillRect(i * barWidth, canvas.height - barHeight, barWidth - 1, barHeight);
        
        // Peak indicator for loud frequencies
        if (value > 200) {
          ctx.fillStyle = "#fbbf24";
          ctx.shadowColor = "#fbbf24";
          ctx.fillRect(i * barWidth, canvas.height - barHeight - 4, barWidth - 1, 3);
        }
      }
      
      ctx.shadowBlur = 0;
    }

    render();
  }

  onMount(() => {
    ctx = canvas.getContext("2d");
    canvas.width = canvas.clientWidth;
    canvas.height = 200;
    
    // Initialize audio context immediately so visualizer works
    initAudio();
    draw();
  });

  onDestroy(() => stop());
</script>

<div class="container">
  <!-- Hero -->
  <div class="hero">
    <h1 class="title">
      <span class="icon">🎹</span>
      Basic Web Audio Synth
    </h1>
    <p class="subtitle">Simple Oscillator + GainNode + Real-time Visualizer</p>
  </div>

  <!-- Control Panel -->
  <div class="control-panel">
    <div class="panel-header">
      <h2 class="panel-title">
        <svg class="icon-svg" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="3" stroke="currentColor" stroke-width="2"/>
          <path d="M12 1v6m0 6v6M23 12h-6m-6 0H5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        </svg>
        Sound Controls
      </h2>
      <div class="status-indicator {isPlaying ? 'active' : ''}">
        {isPlaying ? 'Playing' : 'Stopped'}
      </div>
    </div>

    <div class="control-group">
      <label class="control-label">
        <svg class="label-icon" viewBox="0 0 24 24" fill="none">
          <path d="M12 2a10 10 0 100 20 10 10 0 000-20z" stroke="currentColor" stroke-width="2"/>
          <path d="M12 6v6l4 2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        </svg>
        Waveform
      </label>
      <select bind:value={type} class="premium-select">
        <option value="sine">Sine Wave</option>
        <option value="square">Square Wave</option>
        <option value="sawtooth">Sawtooth Wave</option>
        <option value="triangle">Triangle Wave</option>
      </select>
    </div>

    <div class="control-group">
      <label class="control-label">
        <svg class="label-icon" viewBox="0 0 24 24" fill="none">
          <path d="M12 4v16m-8-8h16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        </svg>
        Frequency: <span class="value">{frequency} Hz</span>
      </label>
      <input type="range" min="100" max="1200" bind:value={frequency}
        oninput={() => { if (osc) osc.frequency.value = frequency }}
        class="premium-slider" />
    </div>

    <div class="control-group">
      <label class="control-label">
        <svg class="label-icon" viewBox="0 0 24 24" fill="none">
          <path d="M11 5L6 9H2v6h4l5 4V5z" stroke="currentColor" stroke-width="2"/>
        </svg>
        Volume: <span class="value">{(volume * 100).toFixed(0)}%</span>
      </label>
      <input type="range" min="0" max="1" step="0.01" bind:value={volume}
        oninput={() => { if (gainNode) gainNode.gain.value = volume }}
        class="premium-slider" />
    </div>

    <div class="button-group">
      <button class="play-btn" onclick={play}>
        <svg class="btn-icon" viewBox="0 0 24 24" fill="currentColor">
          <path d="M8 5v14l11-7z"/>
        </svg>
        Play Sound
      </button>
      <button class="stop-btn" onclick={stop}>
        <svg class="btn-icon" viewBox="0 0 24 24" fill="currentColor">
          <rect x="6" y="6" width="12" height="12" rx="2"/>
        </svg>
        Stop Sound
      </button>
    </div>
  </div>

  <!-- Visualizer -->
  <div class="visualizer-section">
    <h2 class="section-title">
      <svg class="title-icon" viewBox="0 0 24 24" fill="none">
        <path d="M3 3v18h18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        <path d="M6 15l3-6 3 6 3-9 3 3" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      Frequency Spectrum
    </h2>
    <canvas bind:this={canvas} class="visualizer-canvas"></canvas>
  </div>
</div>

<style>
  .container {
    max-width: 900px;
    margin: 0 auto;
    padding: 2rem;
  }

  .hero {
    text-align: center;
    margin-bottom: 2.5rem;
    animation: fadeIn 0.8s ease;
  }

  .title {
    font-size: 2.5rem;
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

  .control-panel {
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(20px);
    border: 1px solid rgba(255, 255, 255, 0.2);
    border-radius: 16px;
    padding: 2rem;
    margin-bottom: 2rem;
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  }

  .panel-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 1.5rem;
  }

  .panel-title {
    font-size: 1.5rem;
    font-weight: 700;
    color: white;
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }

  .icon-svg {
    width: 28px;
    height: 28px;
    color: #fbbf24;
  }

  .status-indicator {
    padding: 0.5rem 1rem;
    border-radius: 20px;
    background: rgba(107, 114, 128, 0.5);
    color: white;
    font-weight: 600;
    font-size: 0.875rem;
    transition: all 0.3s ease;
  }

  .status-indicator.active {
    background: rgba(34, 197, 94, 0.2);
    border: 2px solid #22c55e;
    color: #22c55e;
    animation: pulse 1.5s infinite;
  }

  .control-group {
    margin-bottom: 1.5rem;
  }

  .control-label {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    color: rgba(255, 255, 255, 0.9);
    font-weight: 600;
    margin-bottom: 0.75rem;
    font-size: 1rem;
  }

  .label-icon {
    width: 18px;
    height: 18px;
    color: #fbbf24;
  }

  .value {
    color: #fbbf24;
    margin-left: auto;
  }

  .premium-select {
    width: 100%;
    padding: 0.75rem 1rem;
    background: rgba(255, 255, 255, 0.1);
    border: 1px solid rgba(255, 255, 255, 0.2);
    border-radius: 10px;
    color: white;
    font-size: 1rem;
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
    gap: 1rem;
    margin-top: 2rem;
  }

  .play-btn, .stop-btn {
    flex: 1;
    padding: 1rem 1.5rem;
    border: none;
    border-radius: 12px;
    font-weight: 700;
    font-size: 1rem;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.75rem;
    transition: all 0.3s ease;
  }

  .play-btn {
    background: linear-gradient(135deg, #22c55e 0%, #16a34a 100%);
    color: white;
  }

  .play-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(34, 197, 94, 0.4);
  }

  .stop-btn {
    background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
    color: white;
  }

  .stop-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(239, 68, 68, 0.4);
  }

  .btn-icon {
    width: 20px;
    height: 20px;
  }

  .visualizer-section {
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(20px);
    border: 1px solid rgba(255, 255, 255, 0.2);
    border-radius: 16px;
    padding: 2rem;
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

    .button-group {
      flex-direction: column;
    }
  }
</style>
