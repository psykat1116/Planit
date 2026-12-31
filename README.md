![Planit: move work forward, together](public/OpenGraph.png)

# Planit

Planit is a task board for teams, inspired by Trello. You create a board, split the work into lists, and move cards from one list to the next as work gets done.

**Live site:** [planit-liart.vercel.app](https://planit-liart.vercel.app/)

## What you can do

- **Work as a team.** Each workspace has its own members and boards.
- **Create boards** with a background photo from Unsplash. Start empty, or from a template: Sprint, Hiring or Content plan.
- **Organise work** in lists and cards. Add, rename, copy, archive, and drag them into order.
- **Add details** to a card: a description, labels, members, a due date, a checklist and comments.
- **Find things fast.** Search a board, or filter it by label, member or due date.
- **Keep favourites close.** Star a board to move it to the top.
- **Undo mistakes.** Archived boards, lists and cards can be restored.
- **See what changed.** An activity log shows who created, updated, archived or deleted something.
- **Start for free.** Each workspace gets 5 free boards. The Pro plan removes the limit.

## How a board is organised

```mermaid
flowchart TD
    W[Workspace] --> B1[Board: Website launch]
    W --> B2[Board: Hiring]
    B1 --> L1[List: To do]
    B1 --> L2[List: Doing]
    B1 --> L3[List: Done]
    L1 --> C1[Card: Write launch post]
    L2 --> C2[Card: Design onboarding]
```

## Built with

| Tool | What it does here |
| --- | --- |
| [Next.js 16](https://nextjs.org/) and React 19 | Pages, server code and API routes |
| [Tailwind CSS 4](https://tailwindcss.com/) and [Radix UI](https://www.radix-ui.com/) | Styling, menus and dialogs |
| [Clerk](https://clerk.com/) | Sign-in, users and workspaces |
| [Prisma 7](https://www.prisma.io/) and [CockroachDB](https://www.cockroachlabs.com/) | Saving and reading data |
| [Stripe](https://stripe.com/) | Payments for the Pro plan |
| [Unsplash](https://unsplash.com/developers) | Board background photos |
| [Bun](https://bun.sh/) | Installing packages and running scripts |

## Run it on your computer

### 1. Before you start

Install [Bun](https://bun.sh/) and [Node.js](https://nodejs.org/) (version 22.12 or newer, or 24). You also need accounts with Clerk, CockroachDB, Stripe and Unsplash.

In Clerk, turn on **Organizations**. Planit uses them as workspaces.

### 2. Get the code

```bash
git clone https://github.com/psykat1116/Planit.git
cd Planit
bun install
```

### 3. Add your keys

Create a file named `.env.local` in the project folder:

```bash
# The address of the app, with no slash at the end
NEXT_PUBLIC_APP_URL=http://localhost:3000

# CockroachDB
DATABASE_URL=

# Clerk
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up

# Unsplash
NEXT_PUBLIC_UNSPLASH_ACCESS_KEY=

# Stripe
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
```

Keep this file private. Git already ignores it. Anything that starts with `NEXT_PUBLIC_` can be seen in the browser, so never put a secret there.

### 4. Create the database tables

```bash
bunx prisma migrate deploy
```

Use a new, empty database for this. On a database that already has data, read [DATABASE.md](DATABASE.md) first.

### 5. Start the app

```bash
bun dev
```

Open [http://localhost:3000](http://localhost:3000).

### 6. Test payments (optional)

Use Stripe **test mode**. Install the [Stripe CLI](https://docs.stripe.com/stripe-cli), then run:

```bash
stripe listen --forward-to localhost:3000/api/webhook
```

Copy the secret it prints into `STRIPE_WEBHOOK_SECRET`, then restart the app.

## Commands

| Command | What it does |
| --- | --- |
| `bun dev` | Starts the app for development |
| `bun run build` | Builds the app for production |
| `bun run start` | Runs the production build |
| `bun run lint` | Checks the code for common mistakes |
| `bunx prisma studio` | Opens a page where you can view and edit the data |

## Where things are

```text
app/(marketing)     Home page
app/(platform)      Sign-in pages, workspaces and boards
app/api             Card details, archived items and the Stripe webhook
actions             Server code that changes data, one folder per action
components          Shared parts of the interface
hooks               Shared React hooks
lib                 Database, Stripe, plan limits and helpers
prisma              Database schema and migrations
proxy.ts            Redirects signed-in users to the right page
```

## Learn more

- [DESIGNDOC.md](DESIGNDOC.md) explains how the app works and how it should look.
- [DATABASE.md](DATABASE.md) explains the tables and how to change them.

## Author

Made by [Saikat Samanta](https://portfolio-one-gilt-34.vercel.app/).
