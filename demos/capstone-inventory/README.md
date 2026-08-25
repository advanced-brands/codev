# Stall inventory (capstone demo)

A one-purpose list for **Jajja’s Rolex** in Wandegeya: what is on the stall today.

## What I implemented

- Items live in a JavaScript array. The page is redrawn from that array after every add or remove.
- The form can add a name, a quantity, and an optional unit price in UGX.
- Empty names and invalid numbers are blocked. You should not see `NaN`.
- The summary shows how many kinds of item are on the list, and a stock value when any item has a price.
- If the list is empty, the page says so.

`localStorage` keeps the list if you refresh. That is stretch work for the path — learners can pass the capstone without it.

## How to run locally

1. Open `index.html` in a browser, or serve the folder with any static server.
2. Add two items, remove one, check the summary.

## What I would not add yet

Login, a database, or a “real” point-of-sale. This is a list a stall owner could understand on a phone.
