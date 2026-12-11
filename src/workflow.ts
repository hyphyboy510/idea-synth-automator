import { WorkflowEntrypoint, WorkflowStep, WorkflowEvent } from "cloudflare:workers";

type Params = {
  category: string;
  inputMethods?: string[];
};

export class IdeaSynthWorkflow extends WorkflowEntrypoint<Env, Params> {
  async run(event: WorkflowEvent<Params>, step: WorkflowStep) {
    // Step 1: Gather similar methods/formulas/strategies
    const similar = await step.do("gather similar concepts", async () => {
      // Use Workers AI to find parallels
      const aiResult = await this.env.AI.run("@cf/meta/llama-3.1-8b-instruct", {
        messages: [{ role: "user", content: `List 5 methods, formulas or strategies similar to category: ${event.payload.category}` }]
      });
      return aiResult.response || "default mixes";
    });

    // Step 2: Synthesize dual outputs (Bright + Shadow)
    const dual = await step.do("synthesize duality", async () => {
      const bright = `New mix from ${similar}`;
      const shadow = `Refined unused version of prior ideas`;
      return { bright, shadow, category: event.payload.category };
    });

    // Step 3: Log telemetry
    await step.do("audit log", async () => {
      // Write to D1 or KV
      console.log("Telemetry:", dual);
      return { logged: true, timestamp: new Date().toISOString() };
    });

    // Optional sleep for human review or sales trigger
    await step.sleep("optional review pause", "10 seconds");

    return dual;
  }
}
