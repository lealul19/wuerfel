export class Card {
    constructor(info, id) {
        this.info = info;      // Emoji, z. B. 🍎
        this.id = id;          // gleiche ID wie info für echte Paare
        this.open = false;     // true = offen, false = verdeckt
    }

    show() {
        this.open = true;
    }

    hide() {
        this.open = false;
    }
}

export class Memory {
    #cards = [
        new Card('🍎', '🍎'), new Card('🍎', '🍎'),
        new Card('🍌', '🍌'), new Card('🍌', '🍌'),
        new Card('🚗', '🚗'), new Card('🚗', '🚗'),
        new Card('🍩', '🍩'), new Card('🍩', '🍩'),
        new Card('⚽', '⚽'), new Card('⚽', '⚽'),
        new Card('🌳', '🌳'), new Card('🌳', '🌳'),
        new Card('🔨', '🔨'), new Card('🔨', '🔨'),
        new Card('🏠', '🏠'), new Card('🏠', '🏠')
    ];

    constructor() {
        this.status = 'PLAYING';
        this.round = 0;
        this.foundIds = [];
        this.openedCards = [];
        this.board = [];
        this.maxRounds = 25;
        this.reset();
    }

    getNumberOfPairs() {
        return this.#cards.length / 2;
    }

    reset() {
        this.status = 'PLAYING';
        this.round = 0;
        this.foundIds = [];
        this.openedCards = [];

        const shuffled = this.#cards
            .map(card => new Card(card.info, card.id))
            .sort(() => Math.random() - 0.5);

        this.board = [
            shuffled.slice(0, 4),
            shuffled.slice(4, 8),
            shuffled.slice(8, 12),
            shuffled.slice(12, 16)
        ];
    }

    checkStatus() {
        if (this.foundIds.length === this.getNumberOfPairs()) {
            this.status = 'WON';
        } else if (this.round > this.maxRounds) {
            this.status = 'LOST';
        }
    }

    turnCard(card) {
        if (this.status !== 'PLAYING' || card.open || this.openedCards.length === 2) return;

        card.show();
        this.openedCards.push(card);

        if (this.openedCards.length === 2) {
            const [first, second] = this.openedCards;

            if (first.info === second.info) {
                // Match → offen lassen
                this.foundIds.push(first.info);
                this.openedCards = [];
                this.checkStatus();
            } else {
                // Kein Match → nach 1 Sekunde verdecken
                setTimeout(() => {
                    first.hide();
                    second.hide();
                    this.openedCards = [];
                }, 1000);
            }

            this.round++;
        }
    }
}

export const memory = new Memory();
