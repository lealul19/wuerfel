<script>
    export let data;
  </script>
  
  <h2 class="text-3xl font-bold mb-6">🍽️ Unsere Speisen</h2>
  
  <div class="grid md:grid-cols-2 gap-6">
    {#each data.essen as item}
      <div class="bg-white shadow-lg rounded-2xl p-4 flex items-center hover:shadow-xl transition">
        <img src="/uploads/essen.jpg" alt={item.name} class="w-24 h-24 object-cover rounded-lg mr-4"/>
        <div>
          <h3 class="font-semibold text-xl">{item.name}</h3>
          <p class="text-gray-600">{item.price} €</p>
        </div>
      </div>
    {/each}
  </div>
  