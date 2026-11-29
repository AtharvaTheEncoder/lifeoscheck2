import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";

async function packageDirectory(relative = "") {
  const directory = join("data", relative);
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(relative, entry.name);
    if (entry.isDirectory()) {
      await packageDirectory(path);
    } else if (entry.isFile() && entry.name.endsWith(".json")) {
      const source = join("data", path);
      const contents = await readFile(source, "utf8");
      try {
        JSON.parse(contents);
      } catch (error) {
        throw new Error(`Invalid JSON in ${source}`, { cause: error });
      }
      const target = join("dist", source);
      await mkdir(dirname(target), { recursive: true });
      await writeFile(target, contents);
    }
  }
}
await packageDirectory();
