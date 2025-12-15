const fs = require('fs');

function caesarCipher(text, shift) {
    let result = '';
    for (let char of text) {
        if (char >= 'A' && char <= 'Z') {
            let newChar = String.fromCharCode(char.charCodeAt(0) + shift);
            result += newChar;
        } else if (char >= 'a' && char <= 'z') {
            let newChar = String.fromCharCode(char.charCodeAt(0) + shift);
            result += newChar;
        } else {
            result += char;
        }
    }
    return result;
}

fs.readFile('input.txt', 'utf8', (err, data) => {
    if (err) return;
    const encrypted = caesarCipher(data.trim(), 5);
    fs.writeFile('output.txt', encrypted, err => {
        if (err) return;
        console.log('Done');
    });
});




