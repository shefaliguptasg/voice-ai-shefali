1. How did you ensure idempotency?
Session Creation (POST /sessions)

To ensure idempotency for session creation:

I created a unique index on sessionId in MongoDB.

I used MongoDB's atomic upsert operation (findOneAndUpdate with upsert: true).

This guarantees:

If the session does not exist → it is created.

If the session already exists → the existing session is returned.

Multiple identical requests produce the same final state.

Because MongoDB enforces uniqueness at the database level, duplicate sessions cannot be created even under concurrent requests.

Add Event (POST /sessions/:sessionId/events)

For event idempotency:

I created a compound unique index on:

{ sessionId: 1, eventId: 1 }

If a duplicate request is received, MongoDB throws a duplicate key error.

This error is safely handled and the existing event is returned instead of creating a new one.

This ensures that:

The same event cannot be inserted twice within the same session.

The operation remains safe under retries.

Complete Session (POST /sessions/:sessionId/complete)

To ensure idempotency:

The session is updated only if its status is not already completed.

If already completed, the existing session is returned without modification.

The endedAt timestamp is only set once.

This guarantees that repeated completion requests do not alter state incorrectly.


Question 2 : How does your design behave under concurrent requests?

Answer : The system relies on database-level guarantees rather than application-level locks.

Key decisions:

Unique indexes prevent duplicate inserts.

MongoDB atomic operations (findOneAndUpdate, updateOne) ensure consistency.

No in-memory state is used, making the service horizontally scalable.

Example scenarios:

Concurrent Session Creation

If two requests attempt to create the same sessionId simultaneously:

One succeeds in creating the document.

The other matches the existing document due to the unique index.

Only one session exists in the database.

Concurrent Event Insert

If two identical events are inserted simultaneously:

One insert succeeds.

The second fails due to the compound unique index.

The error is handled gracefully and treated as a safe retry.

This approach ensures correctness without distributed locks.


What MongoDB indexes did you choose and why?
 Unique Index on Session
{ sessionId: 1 } (unique)

Reason:

Enforces session uniqueness.

Enables idempotent session creation.

Optimizes lookup by sessionId.
Compound Unique Index on Events
{ sessionId: 1, eventId: 1 } (unique)

Reason:

Ensures event uniqueness per session.

Prevents duplicates under retry scenarios.

Allows same eventId across different sessions.

3️⃣ Compound Index for Event Retrieval
{ sessionId: 1, timestamp: 1 }

Reason:

Optimizes fetching events by session.

Supports sorting by timestamp efficiently.

Improves pagination performance.

These indexes balance correctness and read efficiency while avoiding over-indexing.

4. How would you scale this system for millions of sessions per day?

To scale this system, I would focus on:

1️⃣ Horizontal Scaling of Application Layer

Deploy multiple NestJS instances behind a load balancer.

Ensure stateless design (already achieved).

Use containerized deployment (Docker/Kubernetes).

2️⃣ MongoDB Scaling

Use Replica Sets for high availability.

Introduce Sharding when dataset grows significantly.

Shard by sessionId to distribute load evenly.

3️⃣ Optimizing Event Storage

If event volume becomes very large:

Apply TTL policies if business allows.

Archive completed sessions after a certain duration.

Consider splitting hot vs cold storage.

4️⃣ API-Level Improvements

Move from offset-based pagination to cursor-based pagination.

Introduce rate limiting.

Implement caching for completed sessions if needed.

The current design is intentionally simple but extensible for scale.


5. What did you intentionally keep out of scope, and why?

To keep the solution focused and aligned with the assignment constraints, I intentionally excluded:

Authentication & Authorization (explicitly out of scope)

Distributed locking mechanisms

Background workers or message queues

Event streaming (Kafka, etc.)

Schema versioning

Soft deletes

Complex retry strategies

