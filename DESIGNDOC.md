# Planit design document

This document explains how Planit works, why it is built this way, and how it should look. For the tables, see [DATABASE.md](DATABASE.md). To run the app, see [README.md](README.md).

## The big picture

Planit is one Next.js app. It shows the pages and also runs the server code. Four outside services do the specialised jobs.

```mermaid
flowchart LR
    U[Browser] <--> N[Planit<br/>Next.js app]
    U --> UN[Unsplash<br/>photos]
    N <--> C[Clerk<br/>users and workspaces]
    N <--> D[(CockroachDB<br/>boards, lists, cards)]
    N <--> S[Stripe<br/>payments]
```

| We chose | Because |
| --- | --- |
| Clerk for sign-in | We don't store passwords or build invitations ourselves |
| Stripe for payments | Card details never reach our server |
| Server actions to change data | A form can call server code directly, with no separate API |
| One database for everything else | Boards, lists and cards belong together |

## Pages

```mermaid
flowchart TD
    H["/ Home"] --> SI["/sign-in"]
    H --> SU["/sign-up"]
    SI --> SO["/select-org<br/>Choose a workspace"]
    SU --> SO
    SO --> O["/organization/ID<br/>Boards"]
    O --> A["/activity"]
    O --> SE["/settings"]
    O --> BI["/billing"]
    O --> B["/board/ID"]
    B --> CM[Card window]
```

`proxy.ts` runs before each page and only redirects people who are signed in:

- On the home page with a workspace chosen, they go to that workspace.
- With no workspace chosen, they go to `/select-org`.

It is not the security check. Server actions and card API routes each check the user themselves.

## How data is read

Pages such as the board list run on the server and read the database directly. The browser gets a finished page.

The card window is different. It opens on top of a board, so the browser asks `/api/card/ID` for the card and `/api/card/ID/logs` for its 3 latest changes. The **Archived items** window works the same way, using `/api/board/ID/archive`.

## Cards

A card on the board shows only what has been filled in. Everything is edited in the card window.

| Part | Good to know |
| --- | --- |
| Labels | Belong to one board. Their colours are set in `lib/labels.ts` |
| Members | Chosen from the workspace. The server checks with Clerk that the person is a member |
| Due date | Each person sees it in their own time zone |
| Done | Works with or without a due date |
| Checklist | One list of steps per card. The board shows progress, such as 2/5 |
| Comments | People can delete only their own |

Due dates always use words as well as colour:

```mermaid
flowchart TD
    A{Marked as done?} -->|Yes| D[Green: Done]
    A -->|No| B{Date has passed?}
    B -->|Yes| O[Red: Overdue]
    B -->|No| C{Within 24 hours?}
    C -->|Yes| S[Amber: Due soon]
    C -->|No| L[Grey: just the date]
```

Changes in the card window show at once and are saved behind the scenes, using `hooks/useCardMutation.ts`. If saving fails, the change is undone and a message appears.

## Search and filter

The board already has all its cards in the browser, so searching is instant and doesn't use the server. The rules are in `lib/filterCards.ts`.

- A card must match **every** group that is used: text, labels, members and due date.
- Inside a group, **any** match is enough. Choosing "Bug" and "Urgent" shows cards with either one.
- Cards can't be dragged while a filter is on, because the hidden cards would make their new place unclear.

## Archive, restore and delete

Nothing is deleted with one click. Things are archived first.

```mermaid
stateDiagram-v2
    [*] --> Active
    Active --> Archived: Archive
    Archived --> Active: Restore or Undo
    Archived --> [*]: Delete, then confirm
```

- Archived lists and cards are in the board menu, under **Archived items**. Archived boards are at the bottom of the workspace page.
- A list is archived with its cards, and they come back together.
- A restored list or card goes to the end.
- Archived boards still count towards the free limit. Otherwise, people could archive boards to get around it.

## Stars and templates

- **Stars** are personal. Starring a board moves it to the top for you, not for your teammates.
- **Templates** fill a new board with lists and labels. They are in `lib/templates.ts`, so adding one needs no database change.

## How data is changed

Every change goes through a server action in the `actions` folder. Most follow the same steps:

```mermaid
sequenceDiagram
    actor User
    participant Form
    participant Action as Server action
    participant DB as Database

    User->>Form: Adds a card
    Form->>Action: Sends title and list
    Action->>Action: Is the input valid?
    Action->>Action: Is the user signed in, with a workspace?
    Action->>DB: Save the card
    Action->>DB: Add a line to the activity log
    Action-->>Form: New card, or an error
    Form-->>User: Shows a short message
```

Each action folder has three files:

| File | Purpose |
| --- | --- |
| `schema.ts` | Rules for the input, such as "a title needs 3 letters" |
| `types.ts` | The types for the input and the result |
| `index.ts` | The code that does the work |

## Drag and drop

The board moves the card on screen first and saves it afterwards, so dragging feels instant.

```mermaid
flowchart LR
    A[User drops a card] --> B[Screen updates at once]
    B --> C[New order is sent to the server]
    C --> D{Saved?}
    D -->|Yes| E[Success message]
    D -->|No| F[Error message]
```

If saving fails, the card stays in its new place on screen until the page is refreshed. These aren't written to the activity log: moving cards and lists, labels, members, checklist steps, comments and stars.

## Plans and payments

| | Free | Pro |
| --- | --- | --- |
| Price | ₹0 | ₹99 a month |
| Boards per workspace | 5 | No limit |

```mermaid
sequenceDiagram
    actor User
    participant Planit
    participant Stripe

    User->>Planit: Clicks Upgrade
    Planit->>Stripe: Create a checkout page
    Stripe-->>User: Shows the checkout page
    User->>Stripe: Pays
    Stripe->>Planit: Webhook: checkout finished
    Planit->>Planit: Save the subscription
    Note over Stripe,Planit: Every month
    Stripe->>Planit: Webhook: invoice paid
    Planit->>Planit: Move the end date forward
```

- Planit checks Stripe's signature on every webhook, so nobody can fake a payment message.
- A workspace is Pro until its paid period ends, plus one extra day in case a payment message arrives late.
- If someone cancels, no new invoice is paid and Pro simply runs out. Existing boards stay, but adding more than 5 needs Pro.
- **Upgrade** opens a new checkout if the old subscription has ended. If it is still open in Stripe, it opens the page to manage it, so nobody pays twice.

## Staying safe

- Each workspace's data is found using the workspace ID from Clerk, not one sent by the browser.
- Input is checked on the server, even if the form has already checked it.
- Secret keys stay on the server.

## Look and feel

Planit should feel calm and clear. The user's work is the most colourful thing on the screen.

### Colours

| Name | Value | Used for |
| --- | --- | --- |
| Brand | `#C026D3` | Selected items, highlights and the logo |
| Brand ink | `#2A0A3B` | Headings, dark panels and the logo |
| Near black | `#171717` | Main buttons |
| White | `#FFFFFF` | Page background |
| List grey | `#F1F1F4` | Lists on a board |

Brand and brand ink are set in `app/globals.css`. Use `bg-brand` or `text-brand-ink` instead of typing the colour value.

### Rules

- **Font:** Poppins everywhere.
- **One main button** per screen or window. Others are outlined or plain.
- **Red** is only for deleting things, errors, overdue cards and red labels.
- **Words:** short and plain, with a capital only at the start. Write "New board", not "Create New Board".
- **Buttons with only an icon** need a hidden label for screen readers.
- **Phones:** every page must work at 375 px wide. Only a board's lists may scroll sideways.

### Logo

The logo is two board columns that together look like a "P". Use `components/Logo.tsx` for the logo with the name, and `components/LogoMark.tsx` for the symbol alone.

## Known limits

- Boards don't update live. Refresh to see a teammate's changes.
- Deleting something from the archive can't be undone.
- There are no reminders for due dates.
- If someone changes their name or picture, cards and comments keep the old one.
- The activity page loads the whole history, which will get slow for very busy workspaces.
- The Unsplash key is visible in the browser. Unsplash asks for these requests to go through a server.
- There are no automated tests yet.
