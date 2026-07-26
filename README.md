# `@lucid-softworks/queue-dedupe`

Stable content-based queue idempotency keys and active-job semantics.

```ts
import { createQueueDeduplicationKey } from "@lucid-softworks/queue-dedupe";

const data = { accountId: 42 };
const key = createQueueDeduplicationKey("invoice", { accountId: 42 });
console.log(key, data);
```

Object key order does not affect the generated key. Waiting, scheduled, and
active jobs reserve their key; terminal jobs do not.
