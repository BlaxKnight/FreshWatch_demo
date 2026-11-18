# FreshWatch

**Student:** Mohammad Amin Mirzaee — Student ID: 04121129705027

## Project introduction

FreshWatch is a simple web app that helps people track the expiry dates of the food in their fridge, so they use it in time instead of throwing it away.

## Problem definition

Food is often forgotten in the fridge until it spoils. This wastes money and food. People with busy schedules, families, and students who share a fridge face this problem most.

## Target users

- Families and people who cook at home
- Students and roommates sharing a fridge
- Anyone who wants to reduce food waste and save money

## Features

**Included in this demo (MVP):**
- Add a food item with name, quantity and expiry date
- Items sorted by nearest expiry date
- Color-coded status: fresh, expiring soon (3 days or less), expired
- Dashboard with a summary and a "Needs attention" list
- Filter by status and search by name
- Mark an item as "Used it" or "Throw away"
- History page showing how much food was used in time
- Data saved in the browser (localStorage)

**Possible future features:** notifications, categories, barcode scanning, recipe suggestions, user accounts.

## Pages

| Page | Purpose |
|---|---|
| Dashboard | Summary counts and items that need attention |
| My Fridge | Full item list with filter and search |
| Add Item | Form to add a new item |
| History | Used vs. thrown-away items |

## Technologies

React 18, Vite, plain CSS, browser localStorage.

## How to run the demo

Requires [Node.js](https://nodejs.org) 18 or newer.

```bash
npm install
npm run dev
```

Open the address shown in the terminal (usually http://localhost:5173).

## Demo scenario

1. On the **Dashboard**, click **Load sample data** to fill the fridge with example items.
2. Look at the counts and the **Needs attention** list (expired chicken, milk and yogurt expiring soon).
3. Click **Add item**, enter "Butter" with an expiry date, and submit. You are taken to **My Fridge**.
4. Use the filter chips or search box to find items.
5. Click **Used it** on the milk and **Throw away** on the expired chicken.
6. Open **History** to see the result.

## Screenshots

![Screenshot](designs/1.png)
![Screenshot](designs/2.png)
![Screenshot](designs/3.png)
![Screenshot](designs/4.png)

## Folder structure

```
freshwatch/
├── README.md
├── package.json
├── index.html
└── src/
    ├── main.jsx         Entry point
    ├── App.jsx          App state and page navigation
    ├── pages/           Dashboard, My Fridge, Add Item, History
    ├── components/      Navbar, AddItemForm, FilterBar, ItemList, ItemCard
    ├── hooks/           useLocalStorage
    ├── utils/           Date helpers and sample data
    └── styles/          Global CSS
```
## Links

- GitHub: https://github.com/BlaxKnight/FreshWatch_demo
- Website: https://fw.broombox.ir
