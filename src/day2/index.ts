import { open } from 'node:fs/promises';
import { getBasePath } from '../utils.js';

const fileName = getBasePath().concat('day2/input.txt');

// roygbv
// testinput1 solution: 16
// testinput2 solution: 11
// testinput3 solution: 30
// testinput4 solution: 35

// Key = id, val = count
const distMap = new Map<string, number>([
    ["ro", 1], ["ry", 2], ["rg", 3], ["rb", 4], ["rv", 5], ["rr", 6],
    ["oy", 1], ["og", 2], ["ob", 3], ["ov", 4], ["or", 5], ["oo", 6],
    ["yg", 1], ["yb", 2], ["yv", 3], ["yr", 4], ["yo", 5], ["yy", 6],
    ["gb", 1], ["gv", 2], ["gr", 3], ["go", 4], ["gy", 5], ["gg", 6],
    ["bv", 1], ["br", 2], ["bo", 3], ["by", 4], ["bg", 5], ["bb", 6],
    ["vr", 1], ["vo", 2], ["vy", 3], ["vg", 4], ["vb", 5], ["vv", 6],
]);


var instr = "r";
const file = await open(fileName);
for await (var input of file.readLines()) { instr = instr.concat(input); }
file.close();

console.log(instr, instr.length);

var totalDist = 0;
for (var i = 0; i < instr.length - 1; i++)
{
    console.log("Current chars:", instr[i], instr[i+1], "Current hop dist:", distMap.get(instr[i].concat(instr[i+1])));
    totalDist = totalDist + (distMap.get(instr[i].concat(instr[i+1])) ?? -1000);
    console.log("Running total:", totalDist);
}
console.log("Total distance:", totalDist);