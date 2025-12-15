<script>


    import Watchbutton from '$lib/components/watchbutton.svelte';
    
    let count = $state(0);
    let intervalId = undefined;
    let centiSeconds = $derived(count % 100);
    let seconds = $derived(Math.floor(count / 100) % 60);
    let minutes = $derived(Math.floor(count / 6000) % 60);
    let hours = $derived(Math.floor(count / 360000));
    
    function start() {
        if (intervalId !== undefined) {
            return;
        }
        intervalId = setInterval(() => {
            count++;
        }, 1);
    }
    
    function stop() {
        clearInterval(intervalId);
        intervalId = null;
    }
    
    function reset() {
        clearInterval(intervalId);
        intervalId = undefined;
        count = 0;
    }
    
        </script>	
        
        
        
        <main class="rounded-lg bg-blue-900 p-4 text-white shadow-lg">
            <h1 class="text-2xl font-bold">Stop Watch</h1>
            <div class="mt-4 flex font-mono text-5xl">
                <p>{hours < 10 ? '0' : ''}{hours}</p>
                :
                <p>{minutes < 10 ? '0' : ''}{minutes}</p>
                :
                <p>{seconds < 10 ? '0' : ''}{seconds}</p>
                :
                <p>{centiSeconds < 10 ? '0' : ''}{centiSeconds}</p>
            </div>
    
            <div class="mt-6 flex">
                <Watchbutton title={'Start'} WatchFunction={start}></Watchbutton>
                <Watchbutton title={'Stop'} WatchFunction={stop}></Watchbutton>
                <Watchbutton title={'Reset'} WatchFunction={reset}></Watchbutton>
            </div>
        </main>