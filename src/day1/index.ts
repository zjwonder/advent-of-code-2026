import { open } from 'node:fs/promises';
import { getBasePath } from '../utils.js';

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

var orderedIds = ["fizzbuzz"];

idMap.forEach((count, id) => {
    if (count > (idMap.get(orderedIds[0]) ?? 0)) {
        orderedIds.unshift(id);
    }
    else if (count <= (idMap.get(orderedIds[0]) ?? 0)) {
        orderedIds.push(id);
    }
});

var val1 = parseInt(orderedIds[0]);
var val2 = parseInt(orderedIds[1]);
var val3 = parseInt(orderedIds[2]);

// console.log(val1, "(appeared )  *", val2, "*", val3, "=", val1 * val2 * val3);

console.log(`${val1} (${idMap.get(orderedIds[0])}) * ${val2} (${idMap.get(orderedIds[1])}) * ${val3} (${idMap.get(orderedIds[2])}) = ${val1 * val2 * val3}`);