import { defineChatSessionFunction } from "node-llama-cpp";
import { evaluate, format } from "mathjs";
import { send } from "../utils";

export const description = "Évalue une expression mathématique (ex: '2 * (3 + 4) ^ 2', 'sqrt(144)'). attention utiliser le symbole '*' et non 'x' pour la multiplication"

export const calculator = defineChatSessionFunction({
  description,
  params: {
    type: "object",
    properties: {
      expression: {
        type: "string",
        description: "L'expression mathématique à calculer",
      },
    },
    required: ["expression"],
  },
  async handler({ expression }) {
    try {
      console.log("toll called for : ", expression.toString());
      send("tool is called for " + expression.toString());
      let result = evaluate(expression);
      send("result : " + result);
      let correct = format(result, { precision: 14 });
      send("result correct : " + correct);
      return JSON.stringify({ ok: true, val: Number(correct) });
    } catch (err) {
      let message = `Erreur : ${(err as Error).message}`;
      send(message);
      return JSON.stringify({ ok: false, val: String(message) });
    }
  },
});
