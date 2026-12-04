import type { ChatSessionModelFunction } from "node-llama-cpp";
import { calculator, description as descCalculator } from "./calculator";
import { listfiles, description as descListFiles } from "./listfiles";
import { readfile, description as descReadFile } from "./readfile";

interface ToolDesc {
  description: string,
  fn: ChatSessionModelFunction<any>
}

export const tools: { [key: string]: ToolDesc } = {
  calculator: {
    description: descCalculator,
    fn: calculator
  },
  listfiles: {
    description: descListFiles,
    fn: listfiles
  },
  readfile: {
    description: descReadFile,
    fn: readfile
  }
}
