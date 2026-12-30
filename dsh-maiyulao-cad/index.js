import { execFile } from "node:child_process";
import { createRequire } from "node:module";
import { defineTool } from "@deepseek-ai/dsh-tools";

export const name = "dsh-maiyulao-cad";
export const inject = ["tools"];

const require = createRequire(import.meta.url);

function binaryPath() {
  // maiyulao-cad npm wrapper resolves/downloads the native Rust binary.
  const pkg = require.resolve("maiyulao-cad/package.json");
  return pkg.replace(/package\.json$/, "npm/bin/maiyulao-cad.js");
}

function runCad(args, signal) {
  return new Promise((resolve, reject) => {
    execFile(process.execPath, [binaryPath(), ...args],
      { encoding: "utf8", maxBuffer: 64 * 1024 * 1024, signal },
      (err, stdout, stderr) => {
        if (err && !stdout) reject(new Error(stderr || err.message));
        else resolve(stdout || stderr || "");
      });
  });
}

export function apply(ctx) {
  ctx.tools.register(defineTool({
    name: "cad_eval",
    description: "Run JavaScript against the Maiyulao CAD engine to read, draw, measure or convert real DWG/DXF drawings (no AutoCAD needed). The script uses the global `cad` API: cad.open(path), cad.inspect(), cad.measure(), cad.draw helpers, cad.save(path). Returns the script result / engine output as text.",
    parameters: {
      script: { type: "string", required: true, description: "JavaScript source using the cad API" },
    },
    output: {
      schema: { type: "string" },
      render: (_args, value) => [{ type: "text", text: value }],
    },
    async execute(args, exec) {
      const { writeFile, mkdtemp } = await import("node:fs/promises");
      const { tmpdir } = await import("node:os");
      const { join } = await import("node:path");
      const dir = await mkdtemp(join(tmpdir(), "dsh-cad-"));
      const file = join(dir, "script.js");
      await writeFile(file, args.script, "utf8");
      return runCad(["eval", "--file", file], exec?.signal);
    },
  }));

  ctx.tools.register(defineTool({
    name: "cad_cli",
    description: "Run a Maiyulao CAD CLI command (11 verbs: inspect, measure, render, convert, eval, etc.) on local DWG/DXF/PDF files. Pass argv without the program name, e.g. [\"inspect\", \"drawing.dwg\"].",
    parameters: {
      argv: { type: "array", required: true, description: "CLI arguments array" },
    },
    output: {
      schema: { type: "string" },
      render: (_args, value) => [{ type: "text", text: value }],
    },
    async execute(args, exec) {
      return runCad(args.argv.map(String), exec?.signal);
    },
  }));
}
