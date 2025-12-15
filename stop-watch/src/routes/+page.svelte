<script>
	import Stopwatch from "$lib/components/Stopwatch.svelte";


</script>

<div class="flex h-screen min-w-64 flex-col items-center justify-center gap-4 bg-white">

    <Stopwatch> </Stopwatch>
    <Stopwatch> </Stopwatch>
    <Stopwatch> </Stopwatch>
    <Stopwatch> </Stopwatch>

</div>
        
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