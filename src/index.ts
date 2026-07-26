import { isQueueJobTerminal, type QueueJob } from "@lucid-softworks/queue-core";
import { stableJsonStringify } from "@lucid-softworks/stable-json-stringify";

export function createQueueDeduplicationKey(
  name: string,
  data: unknown,
): string {
  if (name.length === 0) throw new TypeError("Job name cannot be empty");
  return stableJsonStringify({ data, name }) as string;
}

export function isQueueDeduplicationActive(job: QueueJob): boolean {
  return !isQueueJobTerminal(job);
}
