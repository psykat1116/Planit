# Planit database

Planit stores its data in **CockroachDB** and talks to it through **Prisma**. All the tables are described in one file: [prisma/schema.prisma](prisma/schema.prisma).

## The tables

```mermaid
erDiagram
    Board ||--o{ List : "has many"
    List ||--o{ Card : "has many"
    Board ||--o{ Label : "has many"
    Board ||--o{ BoardStar : "starred by"
    Card ||--o{ CardLabel : "tagged with"
    Label ||--o{ CardLabel : "used on"
    Card ||--o{ ChecklistItem : "has many"
    Card ||--o{ CardMember : "assigned to"
    Card ||--o{ Comment : "has many"

    Board {
        uuid id PK
        string orgId "Clerk workspace"
        string title
        string imageId
        string imageThumbUrl
        string imageFullUrl
        string imageUserName
        string imageLinkHTML
        datetime createdAt
        datetime updatedAt
        datetime archivedAt "empty if active"
    }
    List {
        uuid id PK
        string title
        int order
        uuid boardId FK
        datetime createdAt
        datetime updatedAt
        datetime archivedAt "empty if active"
    }
    Card {
        uuid id PK
        string title
        int order
        string description "optional"
        uuid listId FK
        datetime createdAt
        datetime updatedAt
        datetime archivedAt "empty if active"
        datetime dueDate "optional"
        boolean isComplete
    }
    Label {
        uuid id PK
        uuid boardId FK
        string name
        string color "such as green"
        datetime createdAt
        datetime updatedAt
    }
    CardLabel {
        uuid cardId PK, FK
        uuid labelId PK, FK
    }
    ChecklistItem {
        uuid id PK
        uuid cardId FK
        string title
        boolean isDone
        int order
        datetime createdAt
        datetime updatedAt
    }
    CardMember {
        uuid cardId PK, FK
        string userId PK "Clerk user"
        string userName
        string userImage
        datetime createdAt
    }
    Comment {
        uuid id PK
        uuid cardId FK
        string userId "Clerk user"
        string userName
        string userImage
        string text
        datetime createdAt
        datetime updatedAt
    }
    BoardStar {
        uuid boardId PK, FK
        string userId PK "Clerk user"
        datetime createdAt
    }
    AuditLog {
        uuid id PK
        string orgId "Clerk workspace"
        string userId "Clerk user"
        enum action
        uuid entityId
        string entityTitle
        enum entityType
        string userImage
        string userName
        datetime createdAt
        datetime updatedAt
    }
    OrgLimit {
        uuid id PK
        string orgId UK "Clerk workspace"
        int count
        datetime createdAt
        datetime updatedAt
    }
    OrgSubscription {
        uuid id PK
        string orgId UK "Clerk workspace"
        string stripeCustomerId UK
        string stripeSubscriptionId UK
        string stripePriceId
        datetime stripeCurrentPeriodEnd
    }
```

**PK** is the table's own ID. If two columns say PK, the pair is the ID. **FK** points to a row in another table. **UK** means no two rows can share the value.

| Table | One row is | Good to know |
| --- | --- | --- |
| `Board` | One board | Also stores its photo and the photographer's name |
| `List` | One column on a board | `order` sets its place, left to right |
| `Card` | One task | `order` sets its place, top to bottom |
| `Label` | One label on a board | `color` is a name from `lib/labels.ts` |
| `CardLabel` | One label on one card | Links the two tables |
| `ChecklistItem` | One step on a card | `order` sets its place |
| `CardMember` | One person on one card | Keeps a copy of their name and picture |
| `Comment` | One comment on a card | Keeps a copy of the person's name and picture |
| `BoardStar` | One person's star on one board | Each person has their own stars |
| `AuditLog` | One change someone made | Used for the activity log |
| `OrgLimit` | One workspace's free board count | The limit of 5 is in the code, not here |
| `OrgSubscription` | One workspace's Pro plan | Filled in by Stripe messages |

## Where are the users and workspaces?

They are in Clerk, not in this database. We only store their IDs.

```mermaid
flowchart LR
    subgraph Clerk
        U[User]
        O[Workspace]
    end
    subgraph Planit database
        B[Board]
        A[AuditLog]
        L[OrgLimit]
        S[OrgSubscription]
        P[CardMember, Comment<br/>and BoardStar]
    end
    O -. orgId .-> B
    O -. orgId .-> A
    O -. orgId .-> L
    O -. orgId .-> S
    U -. userId .-> A
    U -. userId .-> P
```

The dotted lines are not enforced by the database. If a workspace is deleted in Clerk, its boards stay here until someone removes them.

## Archiving

Archiving sets `archivedAt` to the current time. Restoring empties it again. The row stays where it is, so nothing is lost.

This means normal pages must ask for active rows only:

```ts
where: { boardId, archivedAt: null }
```

Archiving a list doesn't change its cards. They are hidden because their list is.

## What happens when you delete something

Only archived boards, lists and cards can be deleted. The server checks this.

```mermaid
flowchart LR
    B[Delete a board] --> L[Its lists are deleted] --> C[Their cards are deleted] --> P[Card labels, members,<br/>steps and comments are deleted]
    B --> X[Its labels and stars are deleted]
    B -.-> A[Activity log is kept]
```

The database does this by itself. It can't be undone. The activity log stays because each line keeps its own copy of the item's title and the person's name.

## How ordering works

Lists and cards have a number called `order`. Smaller numbers come first.

- A new item gets the biggest number so far, plus 1.
- After a drag, the items in that list are numbered again: 0, 1, 2 and so on.
- The new numbers are saved together. If one fails, none are saved.

## How the free limit works

```mermaid
flowchart TD
    A[User creates a board] --> B{Pro plan?}
    B -->|Yes| D[Create the board]
    B -->|No| C{Fewer than 5<br/>free boards used?}
    C -->|Yes| E[Create the board<br/>and add 1 to count]
    C -->|No| F[Show the upgrade window]
```

Deleting a board on the free plan takes 1 off the count. Boards created or deleted while on Pro don't change it, so the count can differ from the real number of boards after a plan change.

## Fixed values

| Name | Values |
| --- | --- |
| `ACTION` | `CREATE`, `UPDATE`, `DELETE`, `ARCHIVE`, `RESTORE` |
| `ENTITY_TYPE` | `BOARD`, `LIST`, `CARD` |

## Changing the database

Every change is saved as a **migration**: a small SQL file in `prisma/migrations`. This keeps a history, and every database gets the same changes in the same order.

```mermaid
flowchart LR
    A[Edit schema.prisma] --> B[Create a migration] --> C[Read the SQL] --> D[Try it on a<br/>test database] --> E[Run it on the<br/>real database] --> F[Deploy the code]
```

1. Set `DATABASE_URL` to a **test database**, not the real one.
2. Edit `prisma/schema.prisma`.
3. Create the migration file without running it:

   ```bash
   bunx prisma migrate dev --name describe_your_change --create-only
   ```

4. Read the new SQL file. `DROP` means that data will be deleted. If the file creates tables, add this as its first line, because newer CockroachDB versions lock new tables:

   ```sql
   SET create_table_with_schema_locked = false;
   ```

5. Run it on the test database, and check the app:

   ```bash
   bunx prisma migrate deploy
   bunx prisma generate
   bun run build
   ```

6. Back up the real database, set `DATABASE_URL` to it, and run `bunx prisma migrate deploy` again. Do this **before** you deploy the new code.

> **Careful:** don't use `db push` or `migrate reset` on the real database. `migrate reset` deletes everything.

### A database from before migrations

`0_init` describes the tables that existed before this project used migrations. If your database already has them, run this **once**, so Prisma doesn't try to create them again:

```bash
bunx prisma migrate resolve --applied 0_init
bunx prisma migrate deploy
```

An empty database needs only `bunx prisma migrate deploy`.

## Using the database in code

Always import the shared connection from `lib/db.ts`, and always include the workspace ID so people only see their own data:

```ts
import { auth } from "@clerk/nextjs/server";
import { db } from "@/lib/db";

const { orgId } = await auth();
if (!orgId) throw new Error("Unauthorized");

const boards = await db.board.findMany({
  where: { orgId, archivedAt: null },
  orderBy: { createdAt: "desc" },
});
```

Lists and cards have no `orgId` of their own, so check it through the board:

```ts
const card = await db.card.findUnique({
  where: { id: cardId, list: { board: { orgId } } },
});
```

## Useful commands

| Command | What it does |
| --- | --- |
| `bunx prisma studio` | View and edit data in the browser |
| `bunx prisma validate` | Check the schema for mistakes |
| `bunx prisma generate` | Update the database code (also runs after `bun install`) |
| `bunx prisma migrate status` | See which migrations have not run yet |
| `bunx prisma migrate deploy` | Run the migrations that have not run yet |
