<script>
	import './layout.css';
</script>

<div class="app-container">
	<!-- Premium Navigation -->
	<nav class="premium-nav">
		<div class="nav-content">
			<a href="/" class="logo">
				<svg class="logo-icon" viewBox="0 0 24 24" fill="none">
					<path d="M9 18V5l12-2v13M9 18l-7 2V6l7-2M9 18l7-2" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
				</svg>
				<span>Web Audio Studio</span>
			</a>
			<div class="nav-links">
				<a href="/" class="nav-link">Home</a>
				<a href="/basic" class="nav-link">Basic Demo</a>
				<a href="/advanced" class="nav-link">Advanced Synth</a>
			</div>
		</div>
	</nav>

	<!-- Main Content -->
	<main class="main-content">
		<slot />
	</main>

	<!-- Footer -->
	<footer class="premium-footer">
		<p>Web Audio API Studio © 2024</p>
	</footer>
</div>

<style>
	:global(body) {
		margin: 0;
		padding: 0;
		font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
		background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
		min-height: 100vh;
	}

	.app-container {
		min-height: 100vh;
		display: flex;
		flex-direction: column;
	}

	.premium-nav {
		background: rgba(255, 255, 255, 0.1);
		backdrop-filter: blur(20px);
		border-bottom: 1px solid rgba(255, 255, 255, 0.2);
		padding: 1rem 0;
		position: sticky;
		top: 0;
		z-index: 100;
	}

	.nav-content {
		max-width: 1200px;
		margin: 0 auto;
		padding: 0 2rem;
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.logo {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		text-decoration: none;
		color: white;
		font-size: 1.25rem;
		font-weight: 700;
		transition: transform 0.3s ease;
	}

	.logo:hover {
		transform: scale(1.05);
	}

	.logo-icon {
		width: 32px;
		height: 32px;
		color: #fbbf24;
	}

	.nav-links {
		display: flex;
		gap: 1rem;
	}

	.nav-link {
		padding: 0.5rem 1rem;
		color: rgba(255, 255, 255, 0.9);
		text-decoration: none;
		border-radius: 8px;
		transition: all 0.3s ease;
		font-weight: 500;
	}

	.nav-link:hover {
		background: rgba(255, 255, 255, 0.2);
		color: white;
	}

	.main-content {
		flex: 1;
		padding: 2rem;
	}

	.premium-footer {
		background: rgba(0, 0, 0, 0.3);
		backdrop-filter: blur(10px);
		padding: 1.5rem;
		text-align: center;
		color: rgba(255, 255, 255, 0.8);
		border-top: 1px solid rgba(255, 255, 255, 0.1);
	}

	@media (max-width: 768px) {
		.nav-links {
			flex-direction: column;
			gap: 0.5rem;
		}

		.nav-content {
			flex-direction: column;
			gap: 1rem;
		}
	}
</style>
