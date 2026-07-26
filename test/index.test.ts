import { type QueueJob } from "@lucid-softworks/queue-core";
import { describe, expect, it } from "vitest";

import {
  createQueueDeduplicationKey,
  isQueueDeduplicationActive,
} from "../src/index.js";

const job = (state: QueueJob["state"]): QueueJob => ({
  attempt: 0,
  availableAt: 0,
  createdAt: 0,
  data: null,
  id: "job",
  maxAttempts: 1,
  name: "work",
  priority: 0,
  state,
  updatedAt: 0,
});

describe("queue dedupe", () => {
  it("creates stable keys and distinguishes active jobs", () => {
    expect(createQueueDeduplicationKey("work", { b: 2, a: 1 })).toBe(
      createQueueDeduplicationKey("work", { a: 1, b: 2 }),
    );
    expect(isQueueDeduplicationActive(job("active"))).toBe(true);
    expect(isQueueDeduplicationActive(job("completed"))).toBe(false);
    expect(() => createQueueDeduplicationKey("", null)).toThrow(TypeError);
  });
});
