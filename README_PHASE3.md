<!-- Paste these sections into README.md, replacing the three "_Added in Phase 3_" sections, then delete this file. -->

## Cache timings (Task 5)
`GET /api/v1/hubs`, 60 s node-cache TTL, `X-Cache` header shows MISS or HIT. Times from Postman:

| Run | MISS (ms) | HIT (ms) |
|---|---|---|
| 1 | _fill_ | _fill_ |
| 2 | _fill_ | _fill_ |
| 3 | _fill_ | _fill_ |
| **Average** | _fill_ | _fill_ |

HIT responses averaged __ ms versus __ ms for MISS, because a HIT skips the MongoDB query and is served from process memory.

`PATCH /hubs/:id` calls `cache.del('hubs:all')`, so the next GET is a MISS and shows the updated hub.

## Event-driven notification (Task 5c)
`POST /parcels` emits `parcel-booked` and responds without waiting; `listeners/notificationListener.js` simulates a 2 s SMS. Console evidence (the POST line appears before `[NOTIFY] done`):

```
_paste your console output here_
```

## Scaling analysis (Task 5d)
With 3 instances behind a load balancer, each has its own node-cache: an agent's `PATCH /hubs/:id` clears the key only on the instance that served it, so the other two keep serving stale hubs for up to 60 s and hit rates differ per instance. Replace it with a shared Redis cache (same `hubs:all` key, `DEL` on update). The in-process EventEmitter only reaches listeners in the instance that took the request, and a crash or restart within the 2 s window silently loses the notification with no retry. Replace it with a durable queue (Redis/BullMQ, RabbitMQ or SQS) consumed by a separate worker. Both changes move state out of the process, which is what stateless service design requires: any instance can serve any request, and JWT auth already works that way.

## Error-mapping evidence (Task 4)
Postman screenshots: duplicate email -> 409 `{ "success": false, "message": "email already exists" }`; invalid ObjectId -> 400 `Invalid _id`; validation failure -> 400 with an `errors` list.
(Insert the screenshots here.)
