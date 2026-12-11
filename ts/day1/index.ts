import { open } from 'node:fs/promises';
import { getBasePath } from '../../ts/utils.js';

const fileName = getBasePath().concat('day1/input.txt');

// Key = id, val = count
const idMap = new Map<string, number>();

const file = await open(fileName);

for await (var currId of file.readLines())
{
    var prevCount = idMap.get(currId);

    var currCount = prevCount ? prevCount+1 : 1;

    // Add id to list or increment existing value
    idMap.set(currId, currCount);
}

file.close();

var sortedMap = Array.from(idMap).sort((a, b) => b[1] - a[1]);

var val1 = parseInt(sortedMap[0][0]);
var val2 = parseInt(sortedMap[1][0]);
var val3 = parseInt(sortedMap[2][0]);

console.log(`Part 1: ${val1} (${sortedMap[0][1]}) * ${val2} (${sortedMap[1][1]}) * ${val3} (${sortedMap[2][1]}) = ${val1 * val2 * val3}`);

var length = sortedMap.length;
var val4 = parseInt(sortedMap[length-1][0]);
var val5 = parseInt(sortedMap[length-2][0]);
var val6 = parseInt(sortedMap[length-3][0]);

console.log(`Part 2: ${val4} (${sortedMap[length-1][1]}) * ${val5} (${sortedMap[length-2][1]}) * ${val6} (${sortedMap[length-3][1]}) = ${val4 * val5 * val6}`);
