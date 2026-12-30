/**
 * Linear through Deskline. One property per resource the Deskline
 * coverage data lists for this connector, each speaking unified
 * dispatch. Bind to an end user with the client's `forConsumer`.
 */
import type { DispatchTransport } from "./dispatch";
import { CollectionTagsResource } from "./collection-tags";
import { CollectionTicketCommentsResource } from "./collection-ticket-comments";
import { CollectionTicketsResource } from "./collection-tickets";
import { CollectionUsersResource } from "./collection-users";
import { CollectionsResource } from "./collections";
import { IssuesResource } from "./issues";
import { TicketsResource } from "./tickets";

export class LinearConnector {
  readonly collectionTags: CollectionTagsResource;
  readonly collectionTicketComments: CollectionTicketCommentsResource;
  readonly collectionTickets: CollectionTicketsResource;
  readonly collectionUsers: CollectionUsersResource;
  readonly collections: CollectionsResource;
  readonly issues: IssuesResource;
  readonly tickets: TicketsResource;

  constructor(transport: DispatchTransport, consumerId?: string) {
    this.collectionTags = new CollectionTagsResource(transport, consumerId);
    this.collectionTicketComments = new CollectionTicketCommentsResource(transport, consumerId);
    this.collectionTickets = new CollectionTicketsResource(transport, consumerId);
    this.collectionUsers = new CollectionUsersResource(transport, consumerId);
    this.collections = new CollectionsResource(transport, consumerId);
    this.issues = new IssuesResource(transport, consumerId);
    this.tickets = new TicketsResource(transport, consumerId);
  }
}

/** Resources and operations for Linear, from Deskline coverage. */
export const RESOURCES = [
  {
    "resource": "collection-tags",
    "operations": [
      "list",
      "get",
      "create",
      "update",
      "void",
      "delete",
      "batch"
    ]
  },
  {
    "resource": "collection-ticket-comments",
    "operations": [
      "list",
      "get",
      "create",
      "update",
      "void",
      "delete",
      "batch"
    ]
  },
  {
    "resource": "collection-tickets",
    "operations": [
      "list",
      "get",
      "create",
      "update",
      "void",
      "delete",
      "batch"
    ]
  },
  {
    "resource": "collection-users",
    "operations": [
      "list",
      "get",
      "create",
      "update",
      "void",
      "delete",
      "batch"
    ]
  },
  {
    "resource": "collections",
    "operations": [
      "list",
      "get",
      "create",
      "update",
      "void",
      "delete",
      "batch"
    ]
  },
  {
    "resource": "issues",
    "operations": [
      "list",
      "get",
      "create",
      "update",
      "void",
      "delete",
      "batch"
    ]
  },
  {
    "resource": "tickets",
    "operations": [
      "list",
      "get",
      "create",
      "update",
      "void",
      "delete",
      "batch"
    ]
  }
] as const;
