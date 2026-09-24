const { promises, resolve } = require('dns');
const readline = require ('readline');
const interface = readline.createInterface({
    input : process.stdin, // Read from terminal
    output : process.stdout // Write to terminal
});

// interface.question("What is your name? ", (answer) => {
//     console.log(`Hello ${answer}`);
//     interface.close();
// });

function askQuestion(query){
    return new Promise((resolve) => {
        interface.question(query, (answer) => {
            resolve(answer)
        });
    });
}

async function main() {
    const name = await askQuestion('What is your name? ');
    const age = await askQuestion('How old are you? ');
    console.log(`Hello ${name}! You are ${age} years old.`);
    interface.close();}
main();
