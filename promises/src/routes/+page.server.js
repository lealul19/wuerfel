export async function load ({ fetch }){

    const start = performance.now();
    
    //const resp1 = await fetch ("https://htl-assistant.vercel.app/api/projects/longcall");
    //const json1 = await resp1.json();
    
    //const resp2 = await fetch ("https://htl-assistant.vercel.app/api/projects/longcall");
    //const json2 = await resp2.json();
    
    const results = await Promise.all([
        fetch ("https://htl-assistant.vercel.app/api/projects/longcall").then(resp => resp.json()),
        fetch ("https://htl-assistant.vercel.app/api/projects/longcall").then(resp => resp.json()),
    ]
    )
    
    const end = performance.now();
    
    const durationMs = end - start;
    const duration = durationMs / 1000;
    
    return{
        duration
    }
    }