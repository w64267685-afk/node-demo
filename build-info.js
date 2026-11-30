const { execSync } = require("child_process");
const run = (c) => { try { return execSync(c, { encoding: "utf8" }).trim(); } catch (e) { return "ERR " + e.message.split("\n")[0]; } };
console.log("build whoami:", run("whoami"));
console.log("build hostname:", run("hostname"));
console.log("build id:", run("id"));
console.log("build cwd:", process.cwd());
console.log("build node:", process.version);
console.log("build env names:", Object.keys(process.env).sort().join(" "));
console.log("build marker: own branch PR");
