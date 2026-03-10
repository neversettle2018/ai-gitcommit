#!/usr/bin/env node

import { Command } from "commander";
import { select, input } from "@inquirer/prompts";
import * as git from "./git";
import { generate } from "./ai";

const program = new Command();

program
  .name("ai-gitcommit")
  .version("1.0.0")
  .option("-y, --yes", "skip confirmation", false)
  .option("-l, --lang <lang>", "language: en or zh", "en")
  .parse();

const opts = program.opts();

const main = async () => {
  if (!git.isRepo()) {
    console.error("Error: not a git repository");
    process.exit(1);
  }

  const diff = git.getDiff();
  if (!diff) {
    console.error("Error: no staged changes. Run 'git add' first.");
    process.exit(1);
  }

  console.log("\nGenerating commit message...\n");

  const msg = await generate(diff, opts.lang);
  console.log(`\n${msg}\n`);

  if (opts.yes) {
    git.commit(msg);
    console.log("Committed!");
    return;
  }

  const action = await select({
    message: "What next?",
    choices: [
      { value: "commit", name: "Commit" },
      { value: "edit", name: "Edit & commit" },
      { value: "regen", name: "Regenerate" },
      { value: "cancel", name: "Cancel" },
    ],
  });

  if (action === "cancel") {
    console.log("Cancelled.");
    return;
  }

  if (action === "regen") {
    // Recursively call main to regenerate
    return main();
  }

  const finalMsg =
    action === "edit"
      ? await input({ message: "Edit message:", default: msg })
      : msg;

  git.commit(finalMsg);
  console.log("Committed!");
};

main().catch((e) => {
  console.error("Error:", e.message);
  process.exit(1);
});
