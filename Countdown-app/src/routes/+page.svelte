<script>
	let time = 10;
	let intervalId = null;

	// Function to play a tone
	function playTone(frequency = 440, duration = 1) {
		const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
		const oscillator = audioCtx.createOscillator();
		const gainNode = audioCtx.createGain();

		oscillator.type = 'sine'; // Sine wave for a clear tone
		oscillator.frequency.setValueAtTime(frequency, audioCtx.currentTime); // Set frequency

		gainNode.gain.setValueAtTime(1, audioCtx.currentTime);
		gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + duration); // Smooth fade out

		oscillator.connect(gainNode);
		gainNode.connect(audioCtx.destination);

		oscillator.start();
		oscillator.stop(audioCtx.currentTime + duration);
	}

	// Function to start the countdown
	function startCountdown() {
		clearInterval(intervalId);
		intervalId = setInterval(() => {
			time--;
			if (time <= 0) {
				clearInterval(intervalId);
				playTone(); // Play the tone when the countdown reaches zero
			}
		}, 1000);
	}
</script>

<div class="flex min-h-screen flex-col items-center justify-center gap-6 p-4 bg-gradient-to-br from-pink-500 via-purple-500 to-blue-500">
	<input
		type="number"
		bind:value={time}
		min="1"
		class="rounded-lg border border-white px-4 py-2 text-xl bg-white text-black"
		placeholder="Enter seconds"
	/>
	<button
		on:click={startCountdown}
		class="rounded-lg bg-yellow-500 px-6 py-2 text-xl text-white transition-colors hover:bg-yellow-600"
	>
		Start Countdown
	</button>
	<div class="animate-pulse text-center text-9xl font-bold transition-all text-white">
		{time}
	</div>
</div>

<style>
	@keyframes pulse {
		0%,
		100% {
			opacity: 1;
			transform: scale(1);
		}
		50% {
			opacity: 0.8;
			transform: scale(1.05);
		}
	}

	.animate-pulse {
		animation: pulse 1s infinite;
	}
</style>