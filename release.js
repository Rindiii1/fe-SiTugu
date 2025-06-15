#!/usr/bin/env node
import { execSync } from "child_process";

// npm run release "My commit message"
// → git add ., git commit, nothing else.

// npm run release "My commit message" push
// → git add ., git commit, git push origin main.

// npm run release "My commit message" push patch
// → git add ., git commit, npm version patch, git push origin main.


const branch = "main";
const remote = "origin";

const args = process.argv.slice(2);

// 1) Must have at least a commit message
if (args.length < 1) {
  console.error("Error: You must provide at least a commit message.");
  process.exit(1);
}

const commitMessage = args[0];
const secondArg = args[1];   // maybe "push"
const thirdArg = args[2];    // maybe version bump ("patch"/"minor"/"major")

// decide what to do
const shouldPush = secondArg === "push";
const versionType = shouldPush && ["patch", "minor", "major"].includes(thirdArg)
  ? thirdArg
  : null;

try {
  console.log("Staging changes…");
  execSync("git add .", { stdio: "inherit" });

  console.log(`Committing changes: "${commitMessage}"`);
  execSync(`git commit -m "${commitMessage}"`, { stdio: "inherit" });

  if (versionType) {
    console.log(`Bumping version (${versionType})…`);
    execSync(`npm version ${versionType}`, { stdio: "inherit" });
  }

  if (shouldPush) {
    console.log(`Pushing to ${remote}/${branch}…`);
    execSync(`git push ${remote} ${branch}`, { stdio: "inherit" });
  } else {
    console.log("Push skipped.");
  }

  console.log("✔ Release script finished.");
} catch (err) {
  console.error("❌ Error during release process:", err);
  process.exit(1);
}
