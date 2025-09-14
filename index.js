#!/usr/bin/env node
const { spawn } = require("child_process");
const path = require("path");

const binary = path.join(__dirname, "resume"); // rust binary copied here

const child = spawn(binary, [], { stdio: "inherit" });
child.on("exit", (code) => process.exit(code));
