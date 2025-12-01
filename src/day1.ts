import fs from 'fs';
import path from 'path';

// 1. Read the input file
// resolving path ensures it works no matter where you run the command from
const inputPath = path.resolve(import.meta.dirname, '../inputs/day1.txt');
const testInputPath = path.resolve(import.meta.dirname, '../test_inputs/day1_test.txt');
const inputRaw = fs.readFileSync(inputPath, 'utf-8');
const testInputRaw = fs.readFileSync(testInputPath, 'utf-8');

// 2. Process input (trim whitespace and split by lines)
const input = inputRaw.trim().split('\n');
const testInput = testInputRaw.trim().split('\n');

// --- Part 1 ---
function part1(input : string[], debug : boolean) {
    let result = 50;
    let count = 0;
    for (const line of input) {
        const direction = line[0]; 
        const magnitude = parseInt(line.slice(1));
        const operation = direction == 'L' ? -magnitude : magnitude;
        result = (((result + operation) % 100) + 100) % 100;
        if (result == 0) count++; 
        if(debug){
            console.log(`processing: ${line}`);
            console.log(`direction : ${direction}`)
            console.log(`magnitude : ${magnitude}`)
            console.log(`operation : ${operation}`)
            console.log(`result    : ${result}`)
            console.log(`count     : ${count}\n`)
        }
    }
    return count;
}

function part2(input : string[], debug : boolean) {
    let result = 50;
    let count = 0;
    for (const line of input) {
        const direction = line[0]; 
        const magnitude = parseInt(line.slice(1));
        const operation = direction == 'L' ? -magnitude : magnitude;
        const spinCount = Math.trunc(magnitude / 100);
        count += spinCount;
        const rawResult = result + operation % 100; 
        if (result > 0 && rawResult < 0 || result < 100 && rawResult > 100) count++;
        result = (rawResult % 100 + 100) % 100
        if (result == 0) count++;
        if (debug) {
            console.log(`processing : ${line}`);
            console.log(`direction  : ${direction}`)
            console.log(`magnitude  : ${magnitude}`)
            console.log(`operation  : ${operation}`)
            console.log(`spin count : ${spinCount}`)
            console.log(`raw result : ${rawResult}`)
            console.log(`result     : ${result}`)
            console.log(`count      : ${count}\n`)
        }
    }
    return count;
}

console.log(`Part 1 Test : ${part1(testInput, true)}`);
console.log(`Part 2 Test : ${part2(testInput, true)}`);
//console.log(`Part 1 Result : ${part1(input, false)}`);
//console.log(`Part 2 Result : ${part2(input, false)}`);
