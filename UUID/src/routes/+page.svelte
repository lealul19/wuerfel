<script>
    import { v1 as uuidv1 , v4 as uuidv4, v7 as uuidv7} from 'uuid';

    let liste = [];
    for(let i=0; i<1000; i++){
        let id = uuidv1();
        liste.push(id);
        }
    console.log(liste);

    let listee = [];
    for(let i=0; i<1000; i++){
        let id = uuidv4();
        listee.push(id);
        }
    console.log(listee);

    let listeee = [];
    for(let i=0; i<1000; i++){
        let id = uuidv7();
        listeee.push(id);
        }
    console.log(listeee);
    
</script>



