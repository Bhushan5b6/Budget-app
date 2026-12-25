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

Open Budget while you are online. When a new version is ready, a bar offers **Update now**. Your data stays as it is.

## How it has been tested

It has been tested automatically at phone, tablet and computer sizes in Chromium, the engine behind Chrome and Edge, and in WebKit, the engine family behind Safari. It has not been tested by hand on every device, and it has not been tested in Firefox. Keep a backup, and check important figures yourself. It is a planning tool, not financial advice.

## For developers

Plain HTML, CSS and JavaScript with no build step to run it: serve this folder from any static web server. PDF statements are read with [pdf.js](https://github.com/mozilla/pdf.js), whose license is in `pdf-license.txt`.
