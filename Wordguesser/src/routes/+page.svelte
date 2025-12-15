<script>
      import LetterInput from "$lib/components/LetterInput.svelte";
        import { wordguesser } from "$lib/engine.svelte.js";
    
        let l1 = $state("");
        let l2 = $state("");
        let l3 = $state("");
        let l4 = $state("");
    
    </script>
    
    <div class="h-screen flex flex-col items-center justify-center  gap-8 { wordguesser.status == 'WON' ? 'bg-green-200' : wordguesser.status == 'LOST' ? 'bg-red-200' : 'bg-gray-100' }">
    
    
        <div class="bg-white shadow-md rounded-lg p-8 space-y-16">
    
            <div class="flex justify-between items-center">
                <h1 class="text-3xl font-bold text-center mt-4">Word Guesser</h1>
                <div class="flex justify-center mt-4">
                    <button onclick={() => wordguesser.reset()} class="bg-blue-500 hover:bg-blue-600 transition-all text-white px-4 py-2 rounded-lg">
                        Reset
                    </button> 
                </div>
            </div>
        <div>
    
            <p class="text-center text-6xl uppercase my-12">{wordguesser.shuffleWord}
    
                {#if wordguesser.status !== 'PLAYING'}
                   = {wordguesser.word}
                 {/if}
            </p>
    
            <p class="text-center text-lg">{wordguesser.guesses.length} guesses</p>
    
        </div>
    
            <div class="flex justify-center gap-2">
                <LetterInput bind:letter={l1}></LetterInput>
                <LetterInput bind:letter={l2}></LetterInput>
                <LetterInput bind:letter={l3}></LetterInput>
                <LetterInput bind:letter={l4}></LetterInput>
                <button class="bg-blue-500 h-24 hover:bg-blue-600 transition-all hover:cursor-pointer text-white px-4 py-2 rounded-xl text-3xl p-4" onclick={() => wordguesser.checkWord(
                    `${l1}${l2}${l3}${l4}`.toLowerCase()
                )}>
                    Guess
                </button>
    
            </div>
    
    
    
    </div>
    
    </div>