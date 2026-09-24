# Paisa: App Features & How It Works

> A detailed guide to the Paisa Android app, based on the app's source code (database schema version 9, security hardening build 2.5 and later).
> Use it to plan website updates: what we offer, how it works, and how people use it.
>
> Each section begins with **How to use it** (plain wording the website can reuse) and then gives **How it works** (the technical detail behind it).
> The flowcharts use Mermaid, which GitHub and most Markdown viewers draw automatically.
>
> Source: `piyush-malviya-QA/paisa` (the app). The website pages built from this guide are under `/paisa` in this repo.

---

## Table of contents

1. [Paisa at a glance](#1-paisa-at-a-glance)
2. [Getting started: first run](#2-getting-started-first-run)
3. [How a transaction gets saved (save flows)](#3-how-a-transaction-gets-saved-save-flows)
4. [The parser: reading a bank SMS](#4-the-parser-reading-a-bank-sms)
5. [The balance engine](#5-the-balance-engine)
6. [Screens and what each one does](#6-screens-and-what-each-one-does)
7. [Review, corrections and ignored messages](#7-review-corrections-and-ignored-messages)
8. [Managing accounts and cards](#8-managing-accounts-and-cards)
9. [Insights on the home screen](#9-insights-on-the-home-screen)
10. [Subscriptions](#10-subscriptions)
11. [Budgets and alerts](#11-budgets-and-alerts)
12. [Home screen widgets](#12-home-screen-widgets)
13. [Message log and diagnostics](#13-message-log-and-diagnostics)
14. [Security and privacy](#14-security-and-privacy)
15. [Settings reference](#15-settings-reference)
16. [Website update recommendations](#16-website-update-recommendations)
17. [Appendix: source file map](#17-appendix-source-file-map)

---

## 1. Paisa at a glance

**Paisa is a private money tracker for Android that reads your bank SMS, so you never type a transaction.**

- It reads your inbox **once** to find your bank accounts, credit cards, debit cards and FASTag.
- From then on it logs every **new** bank SMS as a transaction, automatically.
- It keeps a live balance for every bank account and the outstanding amount on every credit card.
- It shows where the money went (who you paid, not made-up categories), month against month.
- It does all of this **on the phone**. The app has **no internet permission**, the database is **encrypted**, and a **fingerprint or PIN** is needed to open it.

### Feature summary

| Feature                             | What it does                                                                                                        | Where in the app                                |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| Account discovery                   | Finds every bank account, card and FASTag from your existing SMS, without importing old transactions                | First run, or **Setup → Find my accounts**      |
| Automatic transaction logging       | Every new bank SMS becomes a transaction on its own                                                                 | Background (SMS receiver)                       |
| Missed-message catch-up             | Re-checks the inbox each time the app opens, to catch any SMS the phone failed to deliver                           | Automatic                                       |
| Add a missed SMS by hand            | Paste a bank message and Paisa reads it like a live one                                                             | **Setup → Message log → Add a message by hand** |
| Bank balances                       | Live balance per account from a known balance plus every transaction since                                          | **Accounts** tab                                |
| Credit card outstanding             | Worked out from your credit limit and the "available limit" in card SMS                                             | **Accounts** tab                                |
| Type a balance                      | Set a balance the bank never states in SMS                                                                          | **Accounts** tab, tap an account                |
| Unrecorded-activity detection       | Flags when the bank's stated balance disagrees with the running total (cash, fees, lost SMS)                        | **Accounts** tab                                |
| Debit cards fold into their account | Debit card spends are counted against the bank account behind them                                                  | Automatic, editable in **Manage accounts**      |
| Review queue                        | Messages the parser was unsure about wait for you, never discarded                                                  | **Review** tab (badge shows the count)          |
| "Not a transaction"                 | Hides a message and every future message of the same template                                                       | Activity or Review, row menu                    |
| Ignored message types               | See and undo every "not a transaction" rule                                                                         | **Setup → Ignored message types**               |
| Activity list                       | Every transaction, grouped by day, filterable by account                                                            | **Activity** tab                                |
| Insights                            | Month pulse, spending curve, top payees, biggest changes, repeat payments, who paid you, month by month, new payees | **Home** tab                                    |
| Subscriptions                       | Mark a payment as recurring; see monthly and yearly cost and next due date                                          | **Setup → Subscriptions**                       |
| Budgets                             | Weekly and monthly spending limits with a local notification when crossed                                           | **Setup → Budgets**                             |
| Two home screen widgets             | "Balance" (total across banks) and "Accounts" (every account with its balance)                                      | Android home screen                             |
| Hide amounts                        | One tap blurs every figure on Home and Accounts                                                                     | Eye icon in the top bar                         |
| App lock                            | Fingerprint (strong biometric) or a 4–12 digit PIN on every open                                                    | Lock screen, **Setup → Security**               |
| Encrypted storage                   | SQLCipher database, key held by the Android Keystore                                                                | Automatic                                       |
| Screenshot blocking                 | Screenshots, screen recording and the recent-apps thumbnail are blocked                                             | Automatic                                       |
| Redacted diagnostics                | Share the message log with every digit replaced, to report a parsing problem                                        | **Setup → Message log → Share diagnostics**     |
| Manage accounts                     | Add, rename, retype, link, hide, set a credit limit, or delete                                                      | **Setup → Manage accounts**                     |
| Dark and light theme                | Emerald Material 3 theme with money colours that stay readable in both                                              | Follows the system                              |

**Banks covered by name:** HDFC, Kotak, ICICI, SBI (and SBI Card), UCO and Axis. A generic reader handles new or changed wording from these banks.

**Platform:** Android 8.0 (API 26) and newer. No iOS app. No web app. No account or sign-up.

---

## 2. Getting started: first run

### How to use it

1. Install and open Paisa.
2. **Set a PIN** (4–12 digits). If your phone has a strong fingerprint sensor you can unlock with that afterwards; the PIN is the fallback.
3. Tap **Allow SMS access**. Paisa asks for two permissions: read SMS and receive SMS.
4. Allow notifications if you want budget alerts (optional).
5. Paisa reads your inbox once and lists the accounts and cards it found. **Tracking starts now**: older messages are not imported as transactions.
6. For any account that shows **Needs a balance**, open your bank app and type the balance you see.
7. For a credit card, set the **credit limit** in **Setup → Manage accounts**, so Paisa can work out what you owe.
8. Optional: on phones that kill background apps (Xiaomi, Vivo, Oppo, Realme and similar), tap **Setup → Allow background activity**.

### How it works

```mermaid
flowchart TD
    A[App opens] --> B{PIN set?}
    B -- No --> C[Set a PIN screen]
    B -- Yes --> D[Lock screen: fingerprint or PIN]
    C --> E
    D -- Unlocked --> E{READ_SMS granted?}
    E -- No --> F[Permission gate: 'Paisa reads your bank SMS'<br/>asks READ_SMS + RECEIVE_SMS]
    F -- Granted --> G
    E -- Yes --> G[Ask POST_NOTIFICATIONS once, Android 13+]
    G --> H{Any accounts in the database?}
    H -- No --> I[discoverAccounts:<br/>read whole inbox, create accounts only]
    I --> J[Save newest message time as the cutoff]
    J --> K[Auto-link debit cards to their bank account]
    H -- Yes --> L[backfill: re-read messages newer than the cutoff]
    K --> M[Home screen]
    L --> M
```

- **Discovery** (`Repo.discoverAccounts`) walks the whole SMS inbox, runs each message through the parser, and creates an `Account` for every new `bank:last4` it sees. It stores **no** transaction.
- The newest message's timestamp becomes the **cutoff** (`settings.cutoffTs`). Only messages newer than the cutoff ever become transactions. This keeps months of stale history out of the balances.
- A **debit card** found in messages is linked automatically to the bank's busiest real account (`autoLinkCards`). You can change the link later.
- Accounts you deleted on purpose are skipped (see [section 8](#8-managing-accounts-and-cards)).
- **Consequence for copy:** there is no history backfill. Insights fill in over time: day one gives payees and the daily strip; month two adds month-to-month comparisons; month three adds repeat payments.

---

## 3. How a transaction gets saved (save flows)

There are **four ways** data gets saved in Paisa.

| #   | Save path           | Trigger                                | Code                                            |
| --- | ------------------- | -------------------------------------- | ----------------------------------------------- |
| 1   | Live SMS            | A bank SMS arrives                     | `SmsReceiver` → `Repo.ingest`                   |
| 2   | Catch-up (backfill) | App opens or returns to the foreground | `Vm.backfill` → `Repo.backfill` → `Repo.ingest` |
| 3   | Manual message      | You paste a missed SMS                 | `Vm.ingestManual` → `Repo.ingest`               |
| 4   | Manual balance      | You type an account balance            | `Vm.setBalance` → `anchors` table               |

Paths 1–3 all go through the same function, `Repo.ingest`, so a message is treated the same whichever way it arrives.

### 3.0 Overview: every save path

```mermaid
flowchart LR
    SMS[New bank SMS] --> RCV[SmsReceiver<br/>joins multipart SMS]
    OPEN[App opened / foregrounded] --> BF[backfill<br/>inbox rows newer than cutoff]
    PASTE[Pasted message<br/>Message log screen] --> MAN[ingestManual]
    RCV --> ING[Repo.ingest]
    BF --> ING
    MAN --> ING
    ING --> LOG[(raw_log<br/>last 200 messages)]
    ING --> TX[(txns)]
    ING --> ACC[(accounts<br/>created on sight)]
    ING --> BUD[BudgetChecker]
    BUD --> NOTE[Local notification]
    TX --> UI[Home / Accounts / Activity<br/>+ both widgets refresh]
    TYPE[Typed balance<br/>Accounts screen] --> ANC[(anchors)]
    ANC --> UI
```

### 3.1 Live SMS (the main save flow)

**How to use it:** nothing. Keep Paisa installed and SMS permission on. A new bank message appears in **Activity** within seconds, and the balance and widgets update.

**How it works:**

```mermaid
flowchart TD
    A[SMS_RECEIVED broadcast<br/>only the system can send it: BROADCAST_SMS] --> B[Join multipart parts, take sender + time + body]
    B --> C{Body blank?}
    C -- Yes --> Z[Stop]
    C -- No --> D[goAsync, background thread]
    D --> E[Repo.ingest]
    E --> F{Sender is a known bank?}
    F -- No --> L1[Dropped: not saved, not logged]
    F -- Yes --> G{Older than cutoff?}
    G -- Yes --> L2[Log: 'older than the cutoff, not counted']
    G -- No --> H{Matches a template you marked<br/>'not a transaction'?}
    H -- Yes --> L3[Log: 'matches a message type you marked as not a transaction']
    H -- No --> I[CardParser, then BankParser]
    I -- Noise: OTP, offer, promo --> L4[Log: 'not a transaction']
    I -- Parsed --> J{Same sender + same SHA-256 of body<br/>already stored?}
    J -- Yes --> L5[Log: 'already recorded']
    J -- No --> K{Account known?}
    K -- Deleted by you --> L6[Log: 'account was deleted, not counted']
    K -- New --> K2[Create account, auto-link debit card]
    K -- Known --> M
    K2 --> M{Kind unknown, confidence below 0.6,<br/>or no account number?}
    M -- Yes --> N[Save with needsReview = true<br/>goes to Review tab]
    M -- No --> O[Save transaction]
    O --> P[Budget check, maybe notify]
    N --> Q[Refresh both widgets]
    P --> Q
```

- A message from a sender that is not a recognised bank is dropped before anything is written, so personal texts never reach the database or the log (paisa PR #19).
- Every message from a bank, whatever happened to it, is written to the **message log** with a plain-English outcome, e.g. `saved: DEBIT 40.0 HDFC:1111 by HDFC_UPI_OUT`.
- **Duplicate protection:** each transaction's key is `sender|SHA-256(body)`. The same message delivered live and then found again by backfill is stored once.
- The receiver never crashes on a bad message; any error is logged and the next message is processed normally.

### 3.2 Catch-up (backfill)

**How to use it:** open the app. If Paisa finds messages it missed, it says _"Found N transaction(s) the app missed earlier."_

**How it works:** some phone makers stop background apps, and a lost SMS broadcast cannot be detected from inside the app. So every time the app starts or comes back to the foreground, `Repo.backfill` re-reads inbox messages newer than the cutoff and passes each one to `ingest`. The duplicate check makes this safe and cheap.

### 3.3 Add a message by hand

**How to use it:** **Setup → Message log → Add a message by hand**. Paste the sender (for example `JD-HDFCBK-S`) and the full SMS text, then tap **Parse and save**. It is saved with today's date and time.

**How it works:** `Vm.ingestManual` calls `Repo.ingest` with the current time, so the same checks, parser, review rules and budget check apply. The result shows as _"Saved as a transaction"_, _"Saved, but needs review"_, or _"Could not parse this message"_ (the log then says why). A sender that is not a recognised bank is refused with _"Sender not recognised as a bank."_ and nothing is logged.

### 3.4 Type a balance

**How to use it:** **Accounts** tab → tap an account that says it needs a balance (or tap it at any time) → type the balance you see in your bank app → **Save**. For a credit card, type what you owe now.

**How it works:** saves a `ManualAnchor(accountId, now, balance)`. From that moment the balance is _anchor + every transaction after it_ (see [section 5](#5-the-balance-engine)). The newest anchor wins.

### 3.5 Other things that save data

| Action                  | What is written                                                                                   |
| ----------------------- | ------------------------------------------------------------------------------------------------- |
| Resolve a review item   | Transaction updated (account, kind, amount), `needsReview` cleared, a learned correction recorded |
| Not a transaction       | An ignore rule for the message template; all matching rows hidden                                 |
| Remove this one         | That one row hidden (`excluded`), with Undo                                                       |
| Mark as subscription    | A `subscriptions` row (payee, amount, interval, start date, optional name)                        |
| Save a budget           | A `budgets` row per period (weekly, monthly)                                                      |
| Edit an account         | One single write of name, type, link, credit limit and hidden flag                                |
| Add / delete an account | `accounts` row; delete also removes its transactions and balances and remembers the id            |

---

## 4. The parser: reading a bank SMS

### How to use it

Nothing to set up. Paisa recognises messages from HDFC, Kotak, ICICI, SBI, SBI Card, UCO and Axis. If a message is not understood, it goes to **Review** instead of being lost.

### How it works

- **Rules live in one Python file**, `tools/rules.py`: 34 bank-account rules, 15 credit-card rules and 38 noise patterns. `tools/codegen.py` generates the Kotlin parsers (`BankParser.kt`, `CardParser.kt`, `ParserCommon.kt`) from it, so the Python test harness and the app can never disagree.
- **Sender → bank.** The SMS sender ID is matched against bank tags such as `HDFCBK`, `KOTAKB`, `ICICIB`, `SBIINB`, `SBICRD`, `UCOBNK`, `AXISBK`.
- **Noise filter first.** OTPs, "do not share", offers, pre-approved loans, lounge access, maintenance notices, autopay mandate notices and similar are dropped. A few phrases (`having balance Rs`, `Statement is sent`, `Amt Due`) override the filter because they carry real figures.
- **CardParser runs first**, and only answers for messages that look like a credit card's own SMS. **BankParser** is the catch-all.
- **Generic fallback.** When no rule matches a known bank's message, a generic reader finds the amount by its currency word (`INR`, `Rs`), the account by its masked number (`A/c XX1234`), the direction by the verb (debited, spent, credited, refund…), and the balance by `Avl Bal`. A generic result with an account is kept; without one it goes to Review. This keeps the app working when a bank changes its wording.
- **What a parse produces:** kind (`DEBIT`, `CREDIT`, `CARD_SPEND`, `CARD_PAYMENT`, `CARD_REFUND`, `CARD_STATEMENT`, `BALANCE`, `UNKNOWN`), amount, payee, account last 4 digits, stated balance, available limit, currency and a confidence score.
- **Account identity** is `BANK:last4` (for example `HDFC:1111`). The account number is always the **last** four digits of the masked run.
- **Debit cards and FASTag.** A debit-card spend is tagged `viaCard` and folds into the linked bank account. FASTag is tracked as a wallet.

**Measured accuracy (on the developer's real 2,596-message inbox, build 2):** 1,820 bank messages kept, 1,791 parsed (98.4%), 29 sent to review, zero ghost accounts.

---

## 5. The balance engine

### How to use it

- A green **confirmed** balance means the bank stated it in the latest message.
- An **estimated** balance means Paisa worked it out from the last known balance plus the transactions since.
- **Needs a balance** means Paisa has never seen one. Type it once.
- **"Unrecorded activity found N times"** means the bank's balance disagreed with the running total. That is usually cash, a bank charge, or an SMS that never arrived. Paisa shows the gap and never hides it.

### How it works

```
balance = anchor + every transaction after the anchor
```

```mermaid
flowchart TD
    A[Account + its transactions in time order<br/>+ newest typed balance] --> B{Typed balance exists?}
    B -- Yes --> C[running = typed balance<br/>skip transactions before it]
    B -- No --> D[running = unknown]
    C --> E[For each transaction]
    D --> E
    E --> F[Add or subtract the amount<br/>bank: DEBIT −, CREDIT +<br/>card: SPEND +, PAYMENT/REFUND −]
    F --> G{Message states a balance?<br/>bank: Avl Bal<br/>card: limit − available limit}
    G -- Yes --> H{Differs from running by more than ₹1?}
    H -- Yes --> I[Record a drift: unrecorded activity]
    H -- No --> J
    I --> J[running = stated balance, new anchor]
    G -- No --> K[Next transaction]
    J --> K
    K --> L{Status}
    L --> M[CONFIRMED: last anchor is the latest message]
    L --> N[ESTIMATED: transactions since the anchor]
    L --> O[NEEDS_BALANCE: never seen one]
```

- **Credit cards** use the same engine: outstanding = credit limit − available limit (from card SMS). This needs the credit limit set.
- **Debit cards** are not shown as their own row; their spending counts against the parent bank account.
- **Hidden** accounts and review items are left out of totals.
- The same code (`data/Portfolio.kt`) computes the app screens and both widgets, so they can never disagree.

---

## 6. Screens and what each one does

The app has five tabs at the bottom.

| Tab          | What it shows                                                                                                                                                                     | Actions                                                                   |
| ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| **Home**     | Insights: this month, spending curve, top payees, biggest changes, repeat payments, who paid you, month by month, new this month                                                  | Hide amounts (eye icon), tap the review prompt                            |
| **Accounts** | Total in bank accounts, card outstanding, wallets; each account with status, spent this cycle, transactions counted, balance last confirmed, available limit, unrecorded activity | Tap to type a balance; hide amounts                                       |
| **Activity** | Every transaction grouped by day, day's spend in the header, filter chips per account                                                                                             | Long-press or ⋮: mark as subscription, not a transaction, remove this one |
| **Review**   | Messages the parser was unsure about (badge shows the count)                                                                                                                      | Fix account, kind and amount; show full message; not a transaction        |
| **Setup**    | Your accounts, find my accounts, clear activity, allow background activity, and entry points below                                                                                | Opens the sub-screens                                                     |

**Setup sub-screens:** Manage accounts · Message log · Ignored message types · Security · Subscriptions · Budgets.

---

## 7. Review, corrections and ignored messages

### How to use it

- The **Review** tab lists messages Paisa was not sure about, for example a foreign-currency spend or a message with no account number.
- Fix one by choosing the account, the kind and the amount, then save. It then counts in your balances.
- If a message is not money moving (a reminder, a mandate notice), choose **Not a transaction**. Paisa hides it, hides everything already recorded from the same template, and skips new ones. You can **Undo** from the snackbar.
- **Remove this one** hides a single row without teaching the app anything.
- **Setup → Ignored message types** lists every template you have ignored. Deleting a rule brings the hidden messages back.

### How it works

```mermaid
flowchart TD
    A[Row in Activity or Review] --> B{Your choice}
    B -- Fix --> C[Update account, kind, amount<br/>needsReview = false, confidence = 1.0]
    C --> C2[Record a learned correction]
    B -- Remove this one --> D[excluded = true for this row<br/>Undo available]
    B -- Not a transaction --> E[Signature = message with every digit run as #]
    E --> F[Save ignore rule: sender + signature]
    F --> G[Hide every stored row from that sender with the same signature]
    G --> H[Future matching SMS skipped at ingest]
    H --> I[Undo, or delete the rule in Ignored message types<br/>to bring the rows back]
```

- Rows are **hidden, never deleted**, because the stored row's fingerprint is what stops backfill from importing the same message again.
- The signature masks every number (amounts, dates, account digits), so one rule covers the same notice about any amount or account from that sender.

---

## 8. Managing accounts and cards

### How to use it

**Setup → Manage accounts**:

- **Add account or card**: pick or type the bank, enter the last 4 digits, choose the type (bank account, credit card, debit card, wallet), an optional name and, for a card, an optional credit limit. A debit card asks which account it spends from.
- **Edit**: each account opens read-only. Tap **Edit**, change the name, type, linked account, credit limit or "Hide this account. It is not mine.", then **Save** or **Cancel**. Save is disabled, with the reason shown, if the name is blank, a debit card has no account, or the limit is not a number.
- **Delete**: removes the account with its transactions and typed balances. Later messages from that account are ignored, so it does not come back. Adding it again undoes the delete.
- **Find my accounts** (Setup): re-reads the inbox for accounts only.
- **Clear activity** (Setup): removes every recorded transaction. Accounts, names and limits stay. Cannot be undone.

### How it works

```mermaid
flowchart TD
    A[Tap Edit] --> B[Draft copy of the account]
    B --> C[Change fields: only the draft changes]
    C --> D{Save allowed?}
    D -- No --> E[Save disabled, reason shown]
    D -- Yes --> F{Type changed to or from credit card?}
    F -- Card to other --> G[Rewrite stored kinds:<br/>CARD_SPEND→DEBIT, CARD_PAYMENT/REFUND→CREDIT]
    F -- Other to card --> H[Rewrite: DEBIT→CARD_SPEND, CREDIT→CARD_PAYMENT]
    F -- No --> I
    G --> I[One single write of the whole account row]
    H --> I
    I --> J[Snackbar: 'Saved name.']
```

- A hand-added account uses the same id as a discovered one (`BANK:last4`), so its first real SMS attaches to it. This lets a card carry its credit limit before any message arrives.
- Deleted ids are kept in a settings row (`deletedAccounts`), which both discovery and live ingest check.
- One write per save fixes an old bug where several separate writes raced and half of an edit vanished.

---

## 9. Insights on the home screen

### How to use it

Open **Home**. Cards appear as soon as there is enough data to be true:

| Card            | What it tells you                                                                                                  | Needs                               |
| --------------- | ------------------------------------------------------------------------------------------------------------------ | ----------------------------------- |
| This month      | Money out so far, money in, day X of Y, against the same days last month; budget left or over; projected month end | Day one (comparison from month two) |
| Spending curve  | Running spend this month against last month                                                                        | Month two                           |
| Top payees      | Who took the most this month; share taken by the top five; how much of spending has a named payee                  | Day one                             |
| Biggest changes | Payees you spent more or less on than last month                                                                   | Month two                           |
| Repeat payments | Rent, EMIs, subscriptions found automatically, and any that are late this month                                    | Month three                         |
| Who paid you    | Sources of money in                                                                                                | Day one                             |
| Month by month  | Bars of spending per month                                                                                         | Month two                           |
| New this month  | Payees you had not paid before                                                                                     | Month two                           |

### How it works

- **No spending categories, on purpose.** A merchant dictionary is wrong for many Indian merchants and needs constant correction. Paisa uses two axes the messages already carry: **time** and **who was paid**.
- **Payee clean-up** (`data/Payee.kt`): strips gateway and rail prefixes, reference numbers and company suffixes, so `SWIGGY`, `Swiggy Ltd` and `PAYTM*SWIGGY 8842119` are one payee. A UPI handle or phone number is a person; everything else is a shop. When the parser found no payee, it is recovered from the stored message text.
- **Card bills are not counted twice.** Paying a card bill sends a bank `DEBIT` and a card `CARD_PAYMENT`. The purchases were already counted as card spends, so the matching bank debit (same amount within three days) is left out of spending.
- **Fair comparison.** This month day 1 to today is compared with last month day 1 to the same day.
- **Repeat payments** qualify when a payee appears in three or more months, amounts stay within 15% of their middle value, and gaps are about a month.
- All of this is plain Kotlin with unit tests, computed on the phone.

---

## 10. Subscriptions

### How to use it

1. In **Activity**, long-press a payment (or tap ⋮) and choose **Mark as subscription**.
2. Name it the way you would say it (_Netflix_, _Jio_, _the gym_), and choose how often it repeats: monthly, quarterly, yearly, or every N months.
3. **Setup → Subscriptions** shows the monthly and yearly total, each subscription's next due date ("DUE IN 3D"), and filters by frequency. Cancel one to move it to the inactive list; turn it back on at any time.

### How it works

- A `subscriptions` row keeps a snapshot of the payee and amount from the marked payment, plus your name for it. Your name never overwrites the bank's wording.
- Next due date walks forward from the marked payment one interval at a time until it passes today. Monthly cost = amount ÷ interval in months.
- Marking the same payment twice is blocked with a message instead of crashing.

---

## 11. Budgets and alerts

### How to use it

**Setup → Budgets**. Set a **weekly** and/or **monthly** amount. Set 0 or clear it to turn a budget off. You get one notification the first time spending crosses a budget in that period. The monthly budget also shows on the Home screen's "This month" card as amount left or amount over.

### How it works

```mermaid
flowchart TD
    A[A transaction is saved] --> B[BudgetChecker]
    B --> C{Budget for this period > 0?}
    C -- No --> Z[Nothing]
    C -- Yes --> D{Already notified this period?}
    D -- Yes --> Z
    D -- No --> E[Spend since period start<br/>excludes review items and card bill payments]
    E --> F{Spend > budget?}
    F -- No --> Z
    F -- Yes --> G[Local notification: 'Over your weekly/monthly budget']
    G --> H[Remember notifiedAt, so only one alert per period]
```

- Weeks start on Monday. Months start on the 1st.
- The notification is created on the phone. Nothing is sent anywhere.

---

## 12. Home screen widgets

### How to use it

Long-press the home screen → Widgets → Paisa. Two widgets are offered:

| Widget       | Shows                                                                                                                                                                   |
| ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Balance**  | Total across all bank accounts, and each account under it with a confirmed / estimated / needs-balance dot. Resizes; collapses to the total when short. Refresh button. |
| **Accounts** | Every account with its balance, in a compact or detailed layout depending on the widget's size.                                                                         |

**By default the widgets show dots, not figures**, because the home screen sits in front of the app lock. Tap the **eye** to show real amounts for 30 seconds. To always show amounts, turn on **Setup → Security → Show real amounts on the widget** (you are warned first).

### How it works

- Both widgets read the same `Portfolio` rollup as the app and refresh after every change (grouped with a 0.7 s settle delay).
- The refresh button only recomputes from the local database. It never contacts a bank.
- The reveal window re-masks itself with an inexact alarm (`WidgetTickReceiver`, not exported).
- The accounts widget's refresh action is sent as an explicit intent and is deliberately not in an intent-filter, so other apps cannot spam it.

---

## 13. Message log and diagnostics

### How to use it

- **Setup → Message log** lists the last 200 bank messages and what Paisa did with each one ("saved", "needs review", "not a transaction", "already recorded"…).
- **Share diagnostics** writes the log to a file and opens the share sheet, to report a message that did not parse. Only bank messages are included. Every digit, in the text and in the sender line, is replaced by 9 and accounts are renamed, so amounts, balances and card numbers do not leave the phone.
- **Clear** empties the log.

### How it works

```mermaid
flowchart LR
    A[Share diagnostics] --> B[Dialog explains what the file holds]
    B --> C[Redact: every digit → 9<br/>account ids → short labels]
    C --> D[Write cache/diagnostics/paisa-diagnostics.txt]
    D --> E[Announce a hand-off to the app lock]
    E --> F[System share sheet<br/>FileProvider exposes only that folder]
    F --> G[Return within 60 s: still unlocked]
    G --> H[Folder cleared on next app start]
```

---

## 14. Security and privacy

This is Paisa's strongest story for the website. Every item below is in the code.

### 14.1 Nothing leaves the phone

| Protection                           | Detail                                                                                                                                                                                     |
| ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| No internet permission               | The manifest has no `INTERNET` permission. The app cannot send data anywhere.                                                                                                              |
| No account, no sign-up               | There is no server and no login.                                                                                                                                                           |
| No analytics, ads or crash reporting | No SDKs for these are included.                                                                                                                                                            |
| No logos downloaded                  | Brand tiles are drawn locally from colour and first letter, so no server learns which services you pay for.                                                                                |
| No cloud backup                      | `allowBackup="false"` plus data-extraction rules exclude everything from Google backup and device-to-device transfer.                                                                      |
| Only the permissions it needs        | `READ_SMS`, `RECEIVE_SMS`, `USE_BIOMETRIC`, `POST_NOTIFICATIONS` (optional), `REQUEST_IGNORE_BATTERY_OPTIMIZATIONS` (optional, opens a system screen). It never sends SMS or places calls. |

### 14.2 Data at rest is encrypted

```mermaid
flowchart TD
    A[First start] --> B[Android Keystore creates an AES-256-GCM key<br/>it never leaves the secure hardware]
    B --> C[Generate 32 random bytes: the database passphrase]
    C --> D[Seal the passphrase with the Keystore key<br/>store only the sealed form]
    D --> E[Open paisa.db through SQLCipher<br/>every page on disk encrypted]
    E --> F{Old plaintext database from an earlier build?}
    F -- Yes --> G[Convert once with SQLCipher export<br/>no data lost]
    F -- No --> H[Ready]
    G --> H
    X[Keystore can no longer unwrap the key] --> Y[Delete the unreadable database<br/>rebuild from the SMS inbox<br/>tell the user what was lost]
```

- A copy of the app's files taken off the phone cannot be opened elsewhere, because the key stays inside the phone's Keystore.
- The Keystore key does **not** require a fingerprint, on purpose: the SMS receiver must be able to save a transaction while the app is locked.

### 14.3 The app locks itself

```mermaid
flowchart TD
    A[App process starts] --> B[Always locked]
    B --> C{Strong fingerprint available?}
    C -- Yes --> D[Fingerprint prompt, 'Use PIN instead']
    C -- No --> E[PIN entry]
    E --> F{PIN correct?<br/>PBKDF2-SHA256, 120,000 rounds, random salt,<br/>constant-time compare}
    F -- Yes --> G[Unlocked, attempt count reset]
    F -- No --> H{More than 5 wrong tries?}
    H -- No --> E
    H -- Yes --> I[Wait 30 s, doubling each time, up to 15 min<br/>count kept on disk, survives restarts]
    D -- Success --> G
    G --> J[App goes to background]
    J --> K{Own hand-off announced?<br/>share sheet}
    K -- Yes --> L[Stay unlocked if back within 60 s]
    K -- No --> M{Re-lock delay set?<br/>Immediately / 10 s / 30 s}
    M -- Immediately --> B
    M -- Delay --> N[Lock if still away when the delay ends]
```

- The PIN is never stored, only a slow salted hash, sealed in Keystore-backed storage.
- Lock state lives only in memory, so a fresh start is always locked.
- Change PIN is in **Setup → Security**, and needs the current PIN.

### 14.4 On-screen privacy

- **`FLAG_SECURE`**: screenshots, screen recording and the recent-apps thumbnail are blocked.
- **Hide amounts**: an eye icon on Home and Accounts masks every figure; the choice is remembered.
- **Widgets show dots by default**; real amounts need a tap (30 s) or an explicit, warned opt-in.

### 14.5 Other hardening

- The SMS receiver only accepts broadcasts from the system (`BROADCAST_SMS` permission).
- The diagnostics FileProvider exposes only the `diagnostics/` folder, not the whole cache.
- Release builds are minified with R8 and signed with a real upload key; there is no fallback to the debug key.
- Unit tests cover the PIN hash, the lockout, the lock policy and the redaction.

### 14.6 What the user can delete

| Data                        | How to delete                                    |
| --------------------------- | ------------------------------------------------ |
| All transactions            | **Setup → Clear activity**                       |
| One account and its history | **Setup → Manage accounts → Delete**             |
| Message log                 | **Setup → Message log → Clear**                  |
| Everything                  | Uninstall the app (nothing exists anywhere else) |

### 14.7 Play Store data-safety answers (from the app README)

| Question                      | Answer                                                     |
| ----------------------------- | ---------------------------------------------------------- |
| Data collected                | Financial info (transactions, balances) and Messages (SMS) |
| Shared with third parties     | No                                                         |
| Transmitted off the device    | No. No `INTERNET` permission.                              |
| Encrypted at rest             | Yes, SQLCipher with a Keystore-held key                    |
| Can the user request deletion | Yes, from Setup                                            |

---

## 15. Settings reference

| Where                         | Setting                                                              | Default     |
| ----------------------------- | -------------------------------------------------------------------- | ----------- |
| Top bar (Home, Accounts)      | Show / hide amounts                                                  | Shown       |
| Setup                         | Find my accounts                                                     | —           |
| Setup                         | Clear activity                                                       | —           |
| Setup                         | Allow background activity (battery optimisation exemption)           | Off         |
| Setup → Manage accounts       | Add, edit (name, type, linked account, credit limit, hidden), delete | —           |
| Setup → Message log           | Add a message by hand, share diagnostics, clear                      | —           |
| Setup → Ignored message types | Delete a rule                                                        | —           |
| Setup → Security              | Lock when I leave the app: immediately, after 10 s, after 30 s       | Immediately |
| Setup → Security              | Change PIN                                                           | —           |
| Setup → Security              | Show real amounts on the widget                                      | Off         |
| Setup → Subscriptions         | Rename, cancel, turn back on, filter by frequency                    | —           |
| Setup → Budgets               | Weekly budget, monthly budget                                        | Off         |

---

## 16. Website update recommendations

### 16.1 Pages added in this change

- **Root page (`/`)**: Paisa is now product **№ 02**, next to LinkVerse, with a link to `/paisa`.
- **`/paisa`**: landing page (hero, how it works in four steps, features, privacy band, FAQ).
- **`/paisa/features`**: every feature, grouped.
- **`/paisa/how-it-works`**: the save flows and the balance engine as step-by-step flowcharts.
- **`/paisa/security`**: the security and privacy detail from section 14.
- **`/paisa/privacy`** and **`/paisa/terms`**: the app's privacy policy and terms of use. The privacy policy also covers the website's early-access and contact forms. The Play Store listing and SMS permissions declaration need the privacy policy URL.

### 16.2 Messages to lead with

1. **"You never type a transaction."** Bank SMS in, balances out.
2. **"Nothing leaves your phone."** No internet permission, no account, no cloud. This is rare for a finance app and easy to verify.
3. **"Honest numbers."** Confirmed vs estimated balances, unrecorded activity shown rather than hidden, card bills never counted twice.
4. **"No categories to babysit."** Who you paid and how it compares with last month.

### 16.3 Accuracy notes before writing copy

- **Do not mention "ask the bank for your balance" (missed call or SMS enquiry).** Older change-log entries describe it, but it was removed (database migration 6→7 drops its tables, and `SEND_SMS` / `CALL_PHONE` are gone). Balances the inbox never states are typed in by hand.
- **Old transactions are not imported.** Discovery finds accounts only; tracking starts from install. Say this plainly, and say that insights fill in over the first months.
- **Android only**, Android 8.0+. No iOS, no web, no sync between phones.
- **Banks:** HDFC, Kotak, ICICI, SBI, SBI Card, UCO, Axis. Other banks' messages are not recognised by sender, so their transactions will not be logged. The "Add account" dialog accepts any bank name, but only for manual balances.
- **Availability:** the README prepares a Play Store listing (permissions declaration and data-safety form), but no store URL exists in either repo. The website says "Android" and uses an email early-access CTA until a listing is live.

### 16.4 App behaviour found while reading the code (bugs and limits)

| #   | Finding                                                                                                                                                                                                                                                                                                                                                                        | Where                                                          | Impact on copy                                                                               |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| 1   | The Review screen says _"Fix one and the app remembers it"_. A fix is saved as a learned rule, but only "not a transaction" rules are ever applied to new messages; corrected kinds and accounts are not reused for the next similar SMS.                                                                                                                                      | `Vm.resolve`, `PaisaDao.isIgnored`                             | Don't promise the app "learns" from review fixes until this is wired up.                     |
| 2   | The widget reveal lasts **30 seconds** in code, but the string resource and a manifest comment say **1 minute**.                                                                                                                                                                                                                                                               | `WidgetRepo.REVEAL_DURATION_MS`, `strings.xml` `widget_reveal` | Website uses 30 seconds. Fix the string.                                                     |
| 3   | `ingestManual` handles a result code `3` ("Saved as a balance update") that `Repo.ingest` never returns.                                                                                                                                                                                                                                                                       | `Vm.ingestManual`                                              | None; dead branch.                                                                           |
| 4   | The over-budget notification includes amounts in its text and does not set a lock-screen visibility, so the amounts can show on the lock screen depending on the phone's notification settings. This is weaker than the widgets' masking.                                                                                                                                      | `BudgetNotifier`                                               | Consider `VISIBILITY_PRIVATE` with a public version. Website does not claim otherwise.       |
| 5   | Duplicate protection is `sender + hash of the full text`. Two genuinely separate payments with byte-identical SMS text would be stored once. Bank messages usually carry a reference number or time, so this is rare.                                                                                                                                                          | `Repo.classify`                                                | None.                                                                                        |
| 6   | Weekly budget is alerted but only the monthly budget shows on Home.                                                                                                                                                                                                                                                                                                            | `HomeScreen.MonthPulse`                                        | Say "alerts" for weekly.                                                                     |
| 7   | If the Keystore can no longer unwrap the database key (rare; e.g. after some device resets), the database is rebuilt from the inbox and typed balances and review fixes are lost; the user is told once.                                                                                                                                                                       | `PaisaDb.open`                                                 | Mention in security FAQ as a trade-off of hardware-held keys.                                |
| 8   | **Fixed in paisa PR #19.** The message log used to store every SMS received after setup, including personal texts, and the diagnostics file shared them with the sender's number unmasked. Now a non-bank sender is dropped before anything is written, manual entry refuses a non-bank sender, and the diagnostics file keeps only bank rows with the sender line masked too. | `Repo.ingest`, `Vm.ingestManual`, `Vm.shareLog`                | The privacy policy describes the fixed behaviour. Publish it once PR #19 ships in a release. |

---

## 17. Appendix: source file map

| Area                                             | File (under `app/src/main/java/dev/piyush/paisa/`)                                                                                                                                                                                                                                     |
| ------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Entry, tabs, permission gate, lifecycle backfill | `MainActivity.kt`                                                                                                                                                                                                                                                                      |
| Live SMS                                         | `SmsReceiver.kt`                                                                                                                                                                                                                                                                       |
| Discovery, backfill, ingest, add/delete account  | `data/Repo.kt`                                                                                                                                                                                                                                                                         |
| Database schema, DAO, migrations, SQLCipher open | `data/Db.kt`                                                                                                                                                                                                                                                                           |
| Plaintext → encrypted conversion                 | `data/DbCrypto.kt`                                                                                                                                                                                                                                                                     |
| Balance engine                                   | `data/Balance.kt`                                                                                                                                                                                                                                                                      |
| Account rollup (app + widgets)                   | `data/Portfolio.kt`                                                                                                                                                                                                                                                                    |
| Home insights                                    | `data/Insights.kt`                                                                                                                                                                                                                                                                     |
| Payee clean-up                                   | `data/Payee.kt`                                                                                                                                                                                                                                                                        |
| Subscriptions maths                              | `data/Subs.kt`                                                                                                                                                                                                                                                                         |
| Message template signature                       | `data/Signature.kt`                                                                                                                                                                                                                                                                    |
| Diagnostics redaction                            | `data/Redact.kt`                                                                                                                                                                                                                                                                       |
| Brand tiles                                      | `data/Brands.kt`, `ui/BrandTile.kt`                                                                                                                                                                                                                                                    |
| Parsers (generated)                              | `parse/BankParser.kt`, `parse/CardParser.kt`, `parse/ParserCommon.kt`                                                                                                                                                                                                                  |
| Parser rules (source of truth)                   | `tools/rules.py`, `tools/codegen.py`                                                                                                                                                                                                                                                   |
| Budget alerts                                    | `notify/BudgetChecker.kt`, `notify/BudgetNotifier.kt`                                                                                                                                                                                                                                  |
| Widgets                                          | `widget/BalanceWidget.kt`, `widget/AccountsWidgetProvider.kt`, `widget/AccountsRemoteViewsService.kt`, `widget/WidgetRepo.kt`, `widget/WidgetTickReceiver.kt`                                                                                                                          |
| Keystore sealing                                 | `security/SecureStore.kt`                                                                                                                                                                                                                                                              |
| Database passphrase                              | `security/DbKey.kt`                                                                                                                                                                                                                                                                    |
| PIN hash                                         | `security/PinHash.kt`                                                                                                                                                                                                                                                                  |
| Wrong-PIN lockout                                | `security/AttemptLimiter.kt`                                                                                                                                                                                                                                                           |
| When to lock                                     | `security/LockPolicy.kt`, `security/AppLock.kt`                                                                                                                                                                                                                                        |
| Screens                                          | `ui/HomeScreen.kt`, `ui/AccountsScreen.kt`, `ui/TxnScreen.kt`, `ui/ReviewScreen.kt`, `ui/SetupScreen.kt`, `ui/ManageAccountsScreen.kt`, `ui/MessageLogScreen.kt`, `ui/IgnoredScreen.kt`, `ui/SecurityScreen.kt`, `ui/SubscriptionsScreen.kt`, `ui/BudgetScreen.kt`, `ui/LockScreen.kt` |
| ViewModel (all user actions)                     | `ui/Vm.kt`                                                                                                                                                                                                                                                                             |
| Manifest, backup rules, file provider            | `AndroidManifest.xml`, `res/xml/data_rules.xml`, `res/xml/file_paths.xml`                                                                                                                                                                                                              |
