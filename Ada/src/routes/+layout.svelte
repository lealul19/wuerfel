<script>
	import '../app.css';
  </script>
  
  <!-- Header/Navbar -->
  <header class="bg-white shadow-md sticky top-0 z-50">
	<div class="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
	  <h1 class="text-2xl font-bold text-blue-900">Ada Beach Velipoja</h1>
	  <nav class="space-x-6 font-medium text-gray-700">
		<a href="/" class="hover:text-blue-600 transition">Home</a>
		<a href="/essen" class="hover:text-blue-600 transition">Essen</a>
		<a href="/trinken" class="hover:text-blue-600 transition">Trinken</a>
		<a href="/info" class="hover:text-blue-600 transition">Infos</a>
		<a href="/login" class="hover:text-blue-600 transition">Login</a>
		<a href="/register" class="hover:text-blue-600 transition">Register</a>
	  </nav>
	</div>
  </header>
  
  <main class="font-sans bg-gray-50 min-h-screen">
	<slot />
  </main>
  
  <!-- Footer -->
  <footer class="bg-blue-900 text-white text-center py-6 mt-10">
	<p class="text-sm">&copy; {new Date().getFullYear()} Ada Beach Velipoja · Alle Rechte vorbehalten</p>
  </footer>
  