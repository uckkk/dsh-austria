import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "奥地利国家";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "country_info",
    description: "返回 奥地利（Austria）的首都、人口（万）、货币、电话区号、顶级域与大洲。",
    parameters: {},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => ({ output: { name: "Austria（奥地利）", capital: "维也纳", population_wan: 9040, currency: "EUR", phone_code: "43", tld: ".at", continent: "欧洲" } }))(args),
  }));
}

export { apply, inject, name };
