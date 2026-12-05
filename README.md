# Shelf

A small product card builder: add products with a live preview, edit them, duplicate or delete them, and filter the catalogue by category. Built with React, TypeScript and Tailwind CSS.

**Live:** [react-ts-product-cards.vercel.app](https://react-ts-product-cards.vercel.app)

![Overview](docs/overview.webp)

## Features

- Product editor with a live card preview, inline validation and a colour picker (preset palette plus custom colours)
- Category sidebar on desktop, scrollable filter chips on mobile
- Search, sorting by date, price or name
- Duplicate a card, or delete it with a confirmation and an undo toast
- Products are saved to `localStorage`; the footer link restores the sample catalogue
- Light and dark themes
- Keyboard shortcuts: `N` for a new product, `/` to search

![Product editor](docs/editor.webp)

![Dark theme](docs/dark.webp)

## Stack

React 18, TypeScript, Vite, Tailwind CSS, Headless UI, Heroicons, react-hot-toast

## Running locally

```bash
yarn
yarn dev
```

`yarn build`, `yarn lint` and `yarn preview` are also available.

## Project layout

```
src/
  components/   cards, editor, toolbar, sidebar and ui primitives
  data/         sample products, categories and colour palette
  lib/          storage hook, validation, formatting
  types.ts
```

Sample photos are from Unsplash.
