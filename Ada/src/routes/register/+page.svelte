<script>
    export let form;
  </script>
  
  <section class="relative min-h-screen flex items-center justify-center">
   
    
    <img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1920&q=80" 
         alt="Sunset" class="absolute inset-0 w-full h-full object-cover"/>
    <div class="absolute inset-0 bg-blue-900/60"></div>
  
  
    <div class="relative z-10 bg-white rounded-2xl shadow-2xl p-10 w-full max-w-md">
      <h2 class="text-3xl font-bold text-center text-blue-900 mb-6">📝 Registrieren</h2>
      
      <form method="POST" class="space-y-4">
        <input name="email" type="email" placeholder="Email" 
               class="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"/>
        
        <input name="password" type="password" placeholder="Passwort" 
               class="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"/>
        
        <button type="submit" 
                class="w-full bg-green-600 text-white p-3 rounded-lg font-semibold hover:bg-green-700 transition">
          Registrieren
        </button>
      </form>
      
      {#if form?.message}
        <p class="text-center text-red-500 mt-4">{form.message}</p>
      {/if}
      
      <p class="text-center text-gray-600 mt-6">
        Schon ein Konto? <a href="/login" class="text-blue-600 font-semibold hover:underline">Login</a>
      </p>
    </div>
  </section>
  
  