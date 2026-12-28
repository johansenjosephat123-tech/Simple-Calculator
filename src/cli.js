const readline = require('node:readline');
const { stdin, stdout } = require('node:process');
const { calculate } = require('./calculator');

async function main() {
  const prompt = readline.createInterface({ input: stdin, output: stdout });
  const answers = prompt[Symbol.asyncIterator]();

  async function ask(question) {
    stdout.write(question);
    const answer = await answers.next();
    if (answer.done) {
      throw new Error('Expected three inputs.');
    }
    return answer.value;
  }

  try {
    const left = Number(await ask('First number: '));
    const operator = await ask('Operation (+, -, *, /, %): ');
    const right = Number(await ask('Second number: '));
    const result = calculate(left, operator.trim(), right);
    console.log(`Result: ${result}`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exitCode = 1;
  } finally {
    prompt.close();
  }
}

main();
