<!-- src/components/Calculator.svelte -->  
<script>  
    let num1 = 0;  
    let num2 = 0;  
    let operator = "+";  
    let result = 0;  

    function calculate() {  
        switch (operator) {  
            case "+":  
                result = num1 + num2;  
                break;  
            case "-":  
                result = num1 - num2;  
                break;  
            case "*":  
                result = num1 * num2;  
                break;  
            case "/":  
                result = num2 !== 0 ? num1 / num2 : "Error";  
                break;  
            default:  
                result = "Invalid operator";  
        }  
    }  
</script>  

<main>  
    <h1>Simple Calculator</h1>  
    <div class="calculator">  
        <input type="number" bind:value={num1} placeholder="First Number" class="input" />  
        <select bind:value={operator} class="select">  
            <option value="+">+</option>  
            <option value="-">-</option>  
            <option value="*">*</option>  
            <option value="/">/</option>  
        </select>  
        <input type="number" bind:value={num2} placeholder="Second Number" class="input" />  
        <button on:click={calculate} class="button">Calculate</button>  
        <h2 class="result">Result: {result}</h2>  
    </div>  
</main>  

<style>  
    main {  
        background-color: #e9f5ff;  
        text-align: center;  
        margin-top: 50px;  
      
    }  
    
    .calculator {  
        background-color: #ffffff;  
        border-radius: 10px;  
        padding: 20px;  
        display: inline-block;  
    }  

    h1 {  
        color: #333;  
        margin-bottom: 20px;  
    }  

    .input,  
    .select,  
    .button {  
        border: 1px solid #bbb;  
        border-radius: 5px;  
        padding: 10px;  
        margin: 10px;  
        font-size: 16px;  
        
    }  

    .input:focus,  
    .select:focus {  
        border-color: #66b3ff;   
        outline: none;  
    }  

    .button {  
        background-color: #66b3ff;  
        color: white;  
        cursor: pointer;  
        border: none;  
    }  

    .button:hover {  
        background-color: #3399ff;   
    }  

    .result {  
        margin-top: 20px;  
        color: #444;  
    }  
</style>  