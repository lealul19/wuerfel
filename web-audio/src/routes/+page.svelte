<script lang="ts">
	import { onMount, onDestroy } from "svelte";

	type Voice = {
		id: number;
		type: OscillatorType;
		frequency: number;
		gain: number;
		osc?: OscillatorNode;
		gainNode?: GainNode;
	};

	let audioCtx: AudioContext | null = null;
	let masterGain: GainNode | null = null;
	let analyser: AnalyserNode | null = null;

	let canvas: HTMLCanvasElement | null = null;
	let ctx: CanvasRenderingContext2D | null = null;

	let masterVolume = 0.7;
	let voices: Voice[] = [];
	const NUM_VOICES = 3;

	function createVoices() {
		voices = [];
		for (let i = 0; i < NUM_VOICES; i++) {
			voices.push({
				id: i,
				type: "sine",
				frequency: 200 + i * 120,
				gain: 0.4
			});
		}
	}
	createVoices();

	function ensureAudio() {
		if (!audioCtx) {
			audioCtx = new AudioContext();
			masterGain = audioCtx.createGain();
			masterGain.gain.value = masterVolume;
			analyser = audioCtx.createAnalyser();
			analyser.fftSize = 4096; // Higher resolution for better frequency detail
			analyser.smoothingTimeConstant = 0.8; // Smooth visualization
			masterGain.connect(analyser);
			analyser.connect(audioCtx.destination);
		}
	}

	async function startVoice(v: Voice) {
		ensureAudio();
		if (audioCtx?.state === "suspended") await audioCtx.resume();
		stopVoice(v);

		const osc = audioCtx!.createOscillator();
		const g = audioCtx!.createGain();

		osc.type = v.type;
		osc.frequency.value = v.frequency;
		g.gain.value = v.gain;

		osc.connect(g);
		g.connect(masterGain!);
		osc.start();

		v.osc = osc;
		v.gainNode = g;
	}

	function stopVoice(v: Voice) {
		try {
			v.osc?.stop();
		} catch {}
		v.osc = undefined;
		v.gainNode = undefined;
	}

	function stopAll() {
		voices.forEach(stopVoice);
	}

	function updateFrequency(v: Voice, val: number) {
		v.frequency = val;
		v.osc?.frequency.setValueAtTime(val, audioCtx!.currentTime);
	}

	function updateGain(v: Voice, val: number) {
		v.gain = val;
		if (v.gainNode) v.gainNode.gain.value = val;
	}

	$: if (masterGain) masterGain.gain.value = masterVolume;

	function drawWaveform() {
		if (!ctx || !canvas) return;

		function draw() {
			requestAnimationFrame(draw);
			
			// Check if analyser exists, if not show empty visualization
			if (!analyser) {
				ctx!.fillStyle = "#1e1b4b";
				ctx!.fillRect(0, 0, canvas!.width, canvas!.height);
				
				// Draw "ready" message
				ctx!.fillStyle = "rgba(251, 191, 36, 0.3)";
				ctx!.font = "16px sans-serif";
				ctx!.textAlign = "center";
				ctx!.fillText("Visualizer Ready - Play a sound!", canvas!.width / 2, canvas!.height / 2);
				return;
			}
			
			const timeBuffer = new Uint8Array(analyser.fftSize);
			const freqBuffer = new Uint8Array(analyser.frequencyBinCount);
			
			// Get both time domain and frequency data
			analyser.getByteTimeDomainData(timeBuffer);
			analyser.getByteFrequencyData(freqBuffer);

			// Dark background
			ctx!.fillStyle = "#1e1b4b";
			ctx!.fillRect(0, 0, canvas!.width, canvas!.height);

			// Draw unified spectrum bars (consistent across all pages)
			const barCount = 256;
			const barWidth = canvas!.width / barCount;
			
			for (let i = 0; i < barCount; i++) {
				const value = freqBuffer[i] || 0;
				const barHeight = (value / 255) * canvas!.height * 0.85;
				
				// Rainbow gradient: purple → blue → cyan → green → yellow
				const hue = (i / barCount) * 280 + 220;
				const saturation = 85;
				const lightness = Math.max(45, 65 * (value / 255));
				const alpha = Math.max(0.6, value / 255);
				
				ctx!.fillStyle = `hsla(${hue}, ${saturation}%, ${lightness}%, ${alpha})`;
				
				// Draw bar with glow effect
				ctx!.shadowBlur = 10;
				ctx!.shadowColor = `hsl(${hue}, ${saturation}%, ${lightness}%)`;
				ctx!.fillRect(
					i * barWidth,
					canvas!.height - barHeight,
					barWidth - 1,
					barHeight
				);
				
				// Peak indicator for loud frequencies
				if (value > 200) {
					ctx!.fillStyle = "#fbbf24";
					ctx!.shadowColor = "#fbbf24";
					ctx!.fillRect(i * barWidth, canvas!.height - barHeight - 4, barWidth - 1, 3);
				}
			}
			
			ctx!.shadowBlur = 0;
		}

		draw();
	}

	onMount(() => {
		if (!canvas) return;
		ctx = canvas.getContext("2d");

		const resize = () => {
			if (!canvas) return;
			canvas.width = canvas.clientWidth;
			canvas.height = 200; // Unified height across all pages
		};

		resize();
		window.addEventListener("resize", resize);
		
		// Initialize audio context immediately so visualizer works
		ensureAudio();
		drawWaveform();

		onDestroy(() => {
			window.removeEventListener("resize", resize);
			stopAll();
		});
	});
</script>

<div class="container">
	<!-- Hero Section -->
	<div class="hero">
		<h1 class="hero-title">
			<span class="icon">🎵</span>
			Web Audio Mixer
		</h1>
		<p class="hero-subtitle">Professional Waveform Visualizer & Multi-Voice Controller</p>
	</div>

	<!-- Stop All Button -->
	<button class="stop-all-btn" onclick={stopAll}>
		<svg class="icon-svg" viewBox="0 0 24 24" fill="none">
			<rect x="6" y="6" width="12" height="12" stroke="currentColor" stroke-width="2" rx="2"/>
		</svg>
		Stop All Voices
	</button>

	<!-- Master Controls -->
	<div class="master-card">
		<h2 class="section-title">
			<svg class="title-icon" viewBox="0 0 24 24" fill="none">
				<path d="M11 5L6 9H2v6h4l5 4V5z" stroke="currentColor" stroke-width="2"/>
				<path d="M19.07 4.93a10 10 0 010 14.14M15.54 8.46a5 5 0 010 7.07" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
			</svg>
			Master Volume
		</h2>
		<div class="control-group">
			<input type="range" min="0" max="1" step="0.01" bind:value={masterVolume} class="premium-slider" />
			<span class="value-display">{(masterVolume * 100).toFixed(0)}%</span>
		</div>
	</div>

	<!-- Voices Grid -->
	<div class="voices-grid">
		{#each voices as v, i}
			<div class="voice-card" style="animation-delay: {i * 0.1}s">
				<div class="voice-header">
					<h3 class="voice-title">Voice {v.id + 1}</h3>
					<div class="voice-indicator {v.osc ? 'active' : ''}"></div>
				</div>

				<div class="control-group">
					<label class="control-label">
						<svg class="label-icon" viewBox="0 0 24 24" fill="none">
							<path d="M12 4v16m-8-8h16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
						</svg>
						Frequency: <span class="value">{v.frequency} Hz</span>
					</label>
					<input type="range" min="100" max="1500" value={v.frequency}
						oninput={(e) => updateFrequency(v, +e.currentTarget.value)}
						class="premium-slider" />
				</div>

				<div class="control-group">
					<label class="control-label">
						<svg class="label-icon" viewBox="0 0 24 24" fill="none">
							<path d="M11 5L6 9H2v6h4l5 4V5z" stroke="currentColor" stroke-width="2"/>
						</svg>
						Volume: <span class="value">{(v.gain * 100).toFixed(0)}%</span>
					</label>
					<input type="range" min="0" max="1" step="0.01" value={v.gain}
						oninput={(e) => updateGain(v, +e.currentTarget.value)}
						class="premium-slider" />
				</div>

				<div class="button-group">
					<button class="play-btn" onclick={() => startVoice(v)}>
						<svg class="btn-icon" viewBox="0 0 24 24" fill="currentColor">
							<path d="M8 5v14l11-7z"/>
						</svg>
						Play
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
				<path d="M6 12l3-3 3 6 3-9 3 3" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
			</svg>
			Waveform Visualizer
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
		margin-bottom: 3rem;
		animation: fadeIn 0.8s ease;
	}

	.hero-title {
		font-size: 3rem;
		font-weight: 800;
		color: white;
		margin-bottom: 0.5rem;
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 1rem;
	}

	.icon {
		font-size: 3.5rem;
		animation: bounce 2s infinite;
	}

	.hero-subtitle {
		font-size: 1.25rem;
		color: rgba(255, 255, 255, 0.9);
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
		font-size: 1.125rem;
		margin-left: 1rem;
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

	.play-btn, .stop-btn {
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

	.play-btn {
		background: linear-gradient(135deg, #22c55e 0%, #16a34a 100%);
		color: white;
	}

	.play-btn:hover {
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
		.hero-title {
			font-size: 2rem;
		}
		
		.voices-grid {
			grid-template-columns: 1fr;
		}
	}
</style>
