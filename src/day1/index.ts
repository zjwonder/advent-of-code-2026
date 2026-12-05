import { open } from 'node:fs/promises';
import { getBasePath } from '../utils.js';

const fileName = getBasePath().concat('day1/input.txt');

// Key = id, val = count
const idMap = new Map<string, number>();

// Key = id, val = count
const topThree = new Map<string, number>([
    ["fizz", 0],
    ["buzz", 0],
    ["fizzbuzz", 0]
]);

const file = await open(fileName);

for await (var currId of file.readLines())
{
    var prevCount = idMap.get(currId);

    var currCount = prevCount ? prevCount+1 : 1;

    // Add id to list or increment existing value
    idMap.set(currId, currCount);

    // Compare against top 3 vals and replace one if applicable
    for (const kvp of topThree) {
        const currTopId = kvp[0];
        const currTopCount = kvp[1];
        if (currCount > currTopCount) {
            topThree.delete(currTopId);
            topThree.set(currId, currCount);
            break; // break if condition match to prevent replacing multiple
        }
    };
}

file.close();

console.log(topThree);