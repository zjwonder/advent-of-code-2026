import { open } from 'node:fs/promises';

const fileName = 'c://repos/advent-of-code-2026/src/day1/input.txt';

// Key = id, val = count
const idMap = new Map<string, number>();

// Key = id, val = count
const topThree = new Map<string, number>([
    ["fizz", 0],
    ["buzz", 0],
    ["fizzbuzz", 0]
]);

const file = await open(fileName);

for await (var line of file.readLines())
{
    var currentCount = idMap.get(line);

    var newCount = currentCount ? currentCount++ : 1;

    // Add id to list or increment existing kvp
    idMap.set(line, newCount);

    // Compare against top 3 vals and replace one if applicable
    for (const kvp of topThree) {
        const id = kvp[0];
        const currentTopCount = kvp[1];
        if (newCount > currentTopCount) {
            topThree.delete(id);
            topThree.set(line, newCount);
            break; // break if condition match to prevent replacing multiple
        }
    };
}

file.close();

console.log(topThree);