# Linear API reference

All Linear calls go through Deskline unified dispatch:

```
POST /v1/platform/dispatch
{ "serviceId": "linear", "category": "issue-tracking",
  "resource": "<resource>", "operation": "<operation>",
  "consumerId": "<end user id>", "record": { }, "id": "<record id>",
  "limit": 25, "cursor": "<cursor>", "scopes": ["<resource>:read"] }
```

List responses carry `data` plus a `pagination` block with
`nextCursor` and `hasMore`. Errors use the shared Deskline
envelope: `code`, `message`, `fix`, `guideUrl`, and `details`
with a `requestId`.

## Resources

### collection-tags

Operations: list, get, create, update, void, delete and batch.
Custom fields: lossless.

| Operation | Client method |
| --- | --- |
| list | `collectionTags.list(params) and .listAll(params)` |
| get | `collectionTags.retrieve(id)` |
| create | `collectionTags.create(record)` |
| update | `collectionTags.update(id, record)` |
| void | `collectionTags.void(id)` |
| delete | `collectionTags.delete(id)` |
| batch | `collectionTags.batch(records, itemOperation)` |

### collection-ticket-comments

Operations: list, get, create, update, void, delete and batch.
Custom fields: lossless.

| Operation | Client method |
| --- | --- |
| list | `collectionTicketComments.list(params) and .listAll(params)` |
| get | `collectionTicketComments.retrieve(id)` |
| create | `collectionTicketComments.create(record)` |
| update | `collectionTicketComments.update(id, record)` |
| void | `collectionTicketComments.void(id)` |
| delete | `collectionTicketComments.delete(id)` |
| batch | `collectionTicketComments.batch(records, itemOperation)` |

### collection-tickets

Operations: list, get, create, update, void, delete and batch.
Custom fields: lossless.

| Operation | Client method |
| --- | --- |
| list | `collectionTickets.list(params) and .listAll(params)` |
| get | `collectionTickets.retrieve(id)` |
| create | `collectionTickets.create(record)` |
| update | `collectionTickets.update(id, record)` |
| void | `collectionTickets.void(id)` |
| delete | `collectionTickets.delete(id)` |
| batch | `collectionTickets.batch(records, itemOperation)` |

### collection-users

Operations: list, get, create, update, void, delete and batch.
Custom fields: lossless.

| Operation | Client method |
| --- | --- |
| list | `collectionUsers.list(params) and .listAll(params)` |
| get | `collectionUsers.retrieve(id)` |
| create | `collectionUsers.create(record)` |
| update | `collectionUsers.update(id, record)` |
| void | `collectionUsers.void(id)` |
| delete | `collectionUsers.delete(id)` |
| batch | `collectionUsers.batch(records, itemOperation)` |

### collections

Operations: list, get, create, update, void, delete and batch.
Custom fields: lossless.

| Operation | Client method |
| --- | --- |
| list | `collections.list(params) and .listAll(params)` |
| get | `collections.retrieve(id)` |
| create | `collections.create(record)` |
| update | `collections.update(id, record)` |
| void | `collections.void(id)` |
| delete | `collections.delete(id)` |
| batch | `collections.batch(records, itemOperation)` |

### issues

Operations: list, get, create, update, void, delete and batch.
Custom fields: lossless.

| Operation | Client method |
| --- | --- |
| list | `issues.list(params) and .listAll(params)` |
| get | `issues.retrieve(id)` |
| create | `issues.create(record)` |
| update | `issues.update(id, record)` |
| void | `issues.void(id)` |
| delete | `issues.delete(id)` |
| batch | `issues.batch(records, itemOperation)` |

### tickets

Operations: list, get, create, update, void, delete and batch.
Custom fields: lossless.

| Operation | Client method |
| --- | --- |
| list | `tickets.list(params) and .listAll(params)` |
| get | `tickets.retrieve(id)` |
| create | `tickets.create(record)` |
| update | `tickets.update(id, record)` |
| void | `tickets.void(id)` |
| delete | `tickets.delete(id)` |
| batch | `tickets.batch(records, itemOperation)` |

## Platform endpoints this client also uses

| Endpoint | Purpose |
| --- | --- |
| POST /v1/platform/dispatch | Every resource operation above |
| GET /v1/platform/coverage | Live coverage list for all connectors |
| GET /v1/end-users, POST /v1/end-users | End users for hosted connect |
| POST /v1/auth-sessions | Hosted connect sessions |
| GET /v1/webhook-endpoints, POST /v1/webhook-endpoints | Webhook endpoints |
| GET /health | Service health |
