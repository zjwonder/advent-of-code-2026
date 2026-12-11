import { open } from 'node:fs/promises';
import { getBasePath } from '../../ts/utils.js';

const fileName = getBasePath().concat('day2/input.txt');

// Part 1:
// testinput1 solution: 16
// testinput2 solution: 11
// testinput3 solution: 30
// testinput4 solution: 35

async function getProgram(fileName: string): Promise<string> {
    var instr = "r";
    const file = await open(fileName);
    for await (var input of file.readLines()) { instr = instr.concat(input); }
    file.close();
    return instr;
}

var instr = await getProgram(fileName);
console.log(instr, instr.length);

function getTotalDist(instr: string): number {
    const distMap = new Map<string, number>([
        ["ro", 1], ["ry", 2], ["rg", 3], ["rb", 4], ["rv", 5], ["rr", 6],
        ["oy", 1], ["og", 2], ["ob", 3], ["ov", 4], ["or", 5], ["oo", 6],
        ["yg", 1], ["yb", 2], ["yv", 3], ["yr", 4], ["yo", 5], ["yy", 6],
        ["gb", 1], ["gv", 2], ["gr", 3], ["go", 4], ["gy", 5], ["gg", 6],
        ["bv", 1], ["br", 2], ["bo", 3], ["by", 4], ["bg", 5], ["bb", 6],
        ["vr", 1], ["vo", 2], ["vy", 3], ["vg", 4], ["vb", 5], ["vv", 6],
    ]);
    var totalDist = 0;
    for (var i = 0; i < instr.length - 1; i++) {
        totalDist = totalDist + (distMap.get(instr[i].concat(instr[i+1])) ?? 0);
    }
    return totalDist;
}

console.log("Total distance:", getTotalDist(instr));

// Part 2:

const pairs = [
    ["ro", "oy", "yg", "gb", "bv", "vr"],
    ["ry", "og", "yb", "gv", "br", "vo"],
    ["rg", "ob", "yv", "gr", "bo", "vy"],
    ["rb", "ov", "yr", "go", "by", "vg"],
    ["rv", "or", "yo", "gy", "bg", "vb"],
    ["rr", "oo", "yy", "gg", "bb", "vv"],
];

var newInstr = "";
var x = instr[0];
var y = "";
for (var i = 0; i < instr.length; i++) {
    for (var j = i+1; j < instr.length; j++) {
        y = instr[j];
        for (var k = 5; k === 0; k--) {
            if (pairs[k].includes(`${x}${y}`)) {
                console.log(`${x}${y}`);
                newInstr.concat(y); instr.slice(0,j).concat(instr.slice(j+1, instr.length-1)); x=y;
            }
            else {
                console.log("poopie")
            }
        }
    }
}
console.log(newInstr);
console.log("Max possible dist:", getTotalDist(newInstr));