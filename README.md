# Budget

A private budget app that runs on your own device. There is no account, no ads and no bank link, and it works with no internet.

**Open it here: https://bhushan5b6.github.io/Budget-app/**

It works on Windows, Mac, Android phones and tablets, iPhone and iPad.

## What it does

- Shows how much of your everyday money is left this month, and whether you are spending too fast
- Tracks every bill with its due date and the paycheck that pays it
- Tells you what is safe to spend until the next paycheck
- Sets money aside for yearly bills such as insurance and registration
- Follows savings, loans and a home loan, and forecasts the months ahead
- Reads card statements (PDF or CSV) on your device and sorts the purchases into categories. This works best with statements from large US banks, so check the result
- Takes the planned and paid amounts of money sent abroad (home loan, home loan extra, parents) from one place, Money to India, and fills the expenses of the month with them
- Keeps a history of every change, so you can undo a change or go back to an older version
- Exports to Excel and CSV

Pay and bills are in US dollars. A home loan and money sent to family can be in another currency.

## Install it

Open the link above on your device, then follow the steps for it. Installing is optional, except that on iPhone and iPad it is the safer choice.

| Device | Steps |
| --- | --- |
| **iPhone or iPad** (Safari) | Tap Share, then **Add to Home Screen**. Keep **Open as Web App** on and tap **Add**. |
| **Android** (Chrome) | Tap **Install Budget** on the page, or the ⋮ menu, then **Add to Home screen** or **Install app**. |
| **Windows, Mac or Linux** (Chrome) | Click **Install Budget** on the page, or the ⋮ menu, **Cast, save, and share**, **Install page as app**. |
| **Windows or Mac** (Edge) | Click **Install Budget** on the page, or the ⋯ menu, **More tools**, **Apps**, **Install this site as an app**. |
| **Mac** (Safari, macOS Sonoma or later) | In the menu bar choose **File**, then **Add to Dock**. |

On iPhone, iPad and Mac Safari, the installed app keeps its data apart from the browser. Install it first, then set up your budget in the installed app.

You need a browser from about mid-2024 or later: Chrome or Edge 123, or Safari 17.5.

## Set up your budget

1. Open Budget and choose **Set up a new budget**.
2. Type your take-home pay. Everything else is optional: rent, bills, cards, yearly bills, savings and loans.
3. Tap **Create my budget**. You can change any of it later.

## Find your way around

| Menu | What it is for |
| --- | --- |
| **Home** | See the month at a glance, your next paycheck and card due dates |
| **Enter** | Add expenses, card statements, money sent to family and money owed to you |
| **Review** | See results: monthly recap, needs and wants, compared months, net worth and search |
| **Plan** | Look ahead: forecast, yearly bills and your plans |
| **More** | Accounts and loans, history and backup, settings |

The **+ Add** button at the top opens the right form from any screen. The colors follow the light or dark setting of your device.

Screens you do not need can be hidden under **More**, then **Settings**. You can also start over there.

## Your data stays with you

- What you enter is saved only on your device, in the browser or the installed app. It is not sent to this website, to GitHub or to anyone else, and the owner of this page cannot see it.
- Each person, and each device, has a separate budget. Devices do not sync.
- Removing the app or clearing the browser's website data can erase your budget, and nobody can get it back for you. Private or incognito windows forget everything when they are closed.

### Back up, or move to another device

1. Go to **More**, then **History and backup**, then **Export everything**. Keep the file somewhere private.
2. On the other device, open Budget and choose the file under **Already have one?**

Do this about once a month.

> **Never upload your backup, your data file or a bank statement to GitHub, and never attach one to an issue.** This repository is public, and those files hold your pay, debts and purchases. Only the empty app belongs here.

## Updates

Go to **More**, then **Settings**, then **Update**. Budget looks for a newer version, and tells you whether it was updated, is already the newest, or the update failed. Before it changes anything, it says whether you have entries that are not in a backup yet. Your data stays as it is.

When a new version is ready while you are online, a bar with the same **Update** button also appears by itself.

## How it has been tested

It has been tested automatically at phone, tablet and computer sizes in Chromium, the engine behind Chrome and Edge, and in WebKit, the engine family behind Safari. It has not been tested by hand on every device, and it has not been tested in Firefox. Keep a backup, and check important figures yourself. It is a planning tool, not financial advice.

## For developers

Plain HTML, CSS and JavaScript. Nothing has to be installed or built to run it. PDF statements are read with [pdf.js](https://github.com/mozilla/pdf.js), whose license is in `pdf-license.txt`.

- **Preview:** run `python3 -m http.server 8000` in this folder, then open http://localhost:8000. The preview has its own data, apart from the published app.
- **Test:** run `node --test tests/conversions.test.mjs` (Node 22 or later).
- **Publish:** push to `main`. GitHub Pages serves this folder, and the **Update** button finds the new version a few minutes later. Always publish `index.html` and `sw.js` from the same build: `index.html` holds a security hash of its own script, and the cache name in `sw.js` is what tells the app that there is a new version.
- **Get newer files into a copy on your computer:** run `git status` first, then `git pull --ff-only`. It stops instead of overwriting when your own uncommitted changes are in the way.

A web page cannot run git, so the **Update** button downloads the published files through the browser instead.
