import os from "os";

export function getBasePath() {
    return os.platform() == "linux" ? "/home/zinky/Repos/advent-of-code-2026/src/" : "c://repos/advent-of-code-2026/src/";
}