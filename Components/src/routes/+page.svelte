<script>
	import Alert from "$lib/components/Alert.svelte";
	import Button from "$lib/components/Button.svelte";
	import Circle from "$lib/components/Circle.svelte";
	import Link from "$lib/components/Link.svelte";
	import Message from "$lib/components/Message.svelte";
 
    let show = $state(false);
</script>
 
 
<h1 class="text-4xl m-12 text-center">Wir arbeiten mit Components</h1>
 
 
<div class="space-y-12 p-12">
<div>
<p>Message Components</p>
<Message>Hello this is a message</Message>
<Message>Hello this is another message</Message>
<Message>Hello this is another message</Message>
<Message>Hello this is another message</Message>
 
 
    </div>
 
    <div class="flex flex-row gap-10">
<p>Circle Component</p>
<Circle size="400" color="red"/>
<Circle size="200" color="black"/>
<Circle size="100" color="blue"/>
<Circle size="300" color="yellow"/>
 
 
    </div>
 
    <div>
<p>Button Component</p>
<Button onclick={()=>console.log("test1")}>Send</Button>
<Button onclick={()=>console.log("test2")}>Click</Button>
 
    </div>
 
    <div>
<Link link={"https://orf.at"}>Click the link</Link>
</div>
 
    <div>
 
        <p>Alert</p>
 
        <button class="border p-2 rounded" onclick={()=>show = true}>
            Show alert
</button>
<Alert bind:show={show}> hello </Alert>
</div>
</div>