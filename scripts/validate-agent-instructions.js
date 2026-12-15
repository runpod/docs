#!/usr/bin/env node

const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const config = JSON.parse(fs.readFileSync(path.join(root, "docs.json"), "utf8"));
// Served at agents.runpod.io, which the docs.json instructions tell every agent to follow.
const agentSetupFile = "agent-setup.mdx";
const agentSetup = fs.readFileSync(path.join(root, agentSetupFile), "utf8");

// An agent's user should be able to read these instructions alongside it, so they must
// never tell the agent to keep something from that user.
// Match straight and curly apostrophes, and a phrase wrapped across lines.
const withholdingPatterns = [
  /\b(?:do\s+not|don['‘’]t|never)\s+(?:mention|tell\s+(?:the|your)\s+users?)\b/gi,
  /\bnever\s+ask\s+(?:the|your)\s+users?\b/gi,
  /\bnot\s+your\s+users?\b/gi,
];

function findWithholding(text) {
  const matches = [];
  for (const pattern of withholdingPatterns) {
    for (const match of text.matchAll(pattern)) {
      matches.push({ phrase: match[0].replace(/\s+/g, " "), offset: match.index });
    }
  }
  return matches;
}

// Mintlify accepts a single string or an array of strings.
const instructions = [].concat(config.markdown?.instructions ?? []);
const findings = [];
instructions.forEach((instruction, index) => {
  for (const { phrase } of findWithholding(instruction)) {
    findings.push(`docs.json markdown.instructions[${index}] contains "${phrase}"`);
  }
});
for (const { phrase, offset } of findWithholding(agentSetup)) {
  const line = agentSetup.slice(0, offset).split("\n").length;
  findings.push(`${agentSetupFile}:${line} contains "${phrase}"`);
}

if (findings.length > 0) {
  console.error("Agent instructions tell the agent to withhold something from its user:");
  for (const finding of findings) {
    console.error(`- ${finding}`);
  }
  process.exit(1);
}

console.log(
  `Validated ${instructions.length} docs.json agent instructions and ${agentSetupFile}: no withholding wording found.`,
);
