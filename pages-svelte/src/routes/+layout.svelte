<script>
    let{children}= $props();
    import '../app.css';
</script>
<nav>
    <a href="/">stadt1</a>
    <a href="/test">stadt2</a>
    <a href="/secondpage">stadt3</a>
</nav>

{@render children()}

<p>After</p>
