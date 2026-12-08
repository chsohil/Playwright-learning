let message = "JavaScript Automation";
let count = 0;

for (let i = 0; i < message.length; i++) {
    if (
        message[i] === 'a' ||
        message[i] === 'e' ||
        message[i] === 'i' ||
        message[i] === 'o' ||
        message[i] === 'u'
    ) {
        count++;
    }
}

console.log("Total vowels:", count);