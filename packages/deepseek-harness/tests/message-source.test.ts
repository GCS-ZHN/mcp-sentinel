import { describe, expect, it } from "bun:test";
import { boundContextSummary, createUserMessage } from "@deepseek-ai/dsh-llm";
import type { SentinelTask } from "@gcszhn/mcp-sentinel-core";
import { buildNotificationText } from "../src/index.js";

describe("completion notice source", () => {
  it("creates a notice with the declared mcp-sentinel message source", () => {
    const task: SentinelTask = {
      id: "sentinel_1",
      request: {
        server: "mock-ci",
        tool: "get_job_status",
        args: {},
        until: { path: "status", is: "eq", value: "completed" },
      },
      createdAt: 1000,
      pollCount: 2,
      lastResult: { status: "completed" },
      pollLog: [],
      status: "completed",
      resolvedAt: 2000,
    };
    const text = buildNotificationText(task, "completed");
    const source = {
      kind: "mcp-sentinel" as const,
      form: "notice" as const,
      summary: boundContextSummary("sentinel sentinel_1 completed"),
    };

    const message = createUserMessage({
      content: [{ type: "text", text }],
      source,
    });

    expect(message.role).toBe("user");
    expect(message.source).toEqual(source);
    expect(message.content).toEqual([{ type: "text", text }]);
  });
});
