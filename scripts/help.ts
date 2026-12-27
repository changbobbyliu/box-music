console.log(`How to use:
  just --list [module]     List recipes, e.g. \`just --list bff\`
  just --usage <recipe>    Show recipe arguments, e.g. \`just --usage bff dev\`
`);

// Inherit stdio so `just` still sees a terminal and keeps its colors.
const list = Bun.spawnSync(['just', '--list'], {
  stdio: ['inherit', 'inherit', 'inherit'],
});
process.exitCode = list.exitCode;
