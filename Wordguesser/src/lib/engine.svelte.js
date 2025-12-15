class Wordguesser {
    #words=[
        "tree","book","time","snow"
    ];


    constructor(){
        this.word = this.#words[Math.floor(Math.random() * this.#words.length)]
        this.shuffleWord= this.word.split('').sort(() => Math.random() - 0.5).join('');
        this.guesses =$state([]);
        this.maxAttempts = 6;
        this.status = $state('PLAYING');

    }

    CheckWord(guess){
        if(this.status !== 'PLAYING'){
            return;
        }
        if (this.guesses.length >= this.maxAttempts){
            this.status = 'LOST';
            return;
        }
    }
}

export const wordguesser = new Wordguesser()