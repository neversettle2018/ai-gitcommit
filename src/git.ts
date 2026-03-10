import { execSync } from "child_process";
import { writeFileSync, unlinkSync } from "fs";
import { tmpdir } from "os";
import { join } from "path";

const MAX_BUFFER = 50 * 1024 * 1024; // 50MB

export const isRepo = (): boolean => {
  try {
    execSync("git rev-parse --is-inside-work-tree", {
      stdio: "pipe",
      maxBuffer: MAX_BUFFER,
    });
    return true;
  } catch {
    return false;
  }
};

export const getDiff = (): string => {
  return execSync("git diff --cached", {
    encoding: "utf-8",
    maxBuffer: MAX_BUFFER,
  }).trim();
};

export const commit = (msg: string): void => {
  const tmpFile = join(tmpdir(), `git-commit-${Date.now}.txt`);
  writeFileSync(tmpFile, msg, "utf-8");
  try {
    execSync(`git commit -F "${tmpFile}"`, {
      stdio: "inherit",
      maxBuffer: MAX_BUFFER,
    });
  } finally {
    unlinkSync(tmpFile);
  }
};
