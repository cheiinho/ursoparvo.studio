// Stop hook: lint, types and tests must pass before Claude finishes, when src/ or docs/ changed.
import { execSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";

const input = JSON.parse(readFileSync(0, "utf8") || "{}");
// Already sent back once this turn: let Claude stop and report instead of looping.
if (input.stop_hook_active) process.exit(0);

process.chdir(process.env.CLAUDE_PROJECT_DIR ?? process.cwd());

const git = (args) => {
  try {
    return execSync(`git ${args}`, { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
  } catch {
    return "";
  }
};
const base = git("merge-base HEAD origin/main") || "HEAD";
const changed =
  git(`diff --name-only ${base} -- src docs`) || git("ls-files --others --exclude-standard -- src docs");
if (!changed) process.exit(0);

if (!existsSync("node_modules")) {
  console.error("src/ or docs/ changed but dependencies are missing. Run `npm ci`, then lint, tsc and tests.");
  process.exit(2);
}

const failures = ["npm run lint", "npx tsc --noEmit", "npm test"].flatMap((command) => {
  try {
    execSync(command, { encoding: "utf8", stdio: "pipe" });
    return [];
  } catch (error) {
    return [`$ ${command}\n${`${error.stdout}${error.stderr}`.slice(-3000)}`];
  }
});
if (failures.length) {
  console.error(`Fix these before finishing:\n\n${failures.join("\n\n")}`);
  process.exit(2);
}
