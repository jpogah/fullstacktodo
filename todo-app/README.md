# Todo App

A full-stack TODO web application built with Next.js, TypeScript, and SQLite.

## Features

- Create, read, update, and delete todos
- Mark todos as complete
- Inline editing

## Tech Stack

- **Next.js App Router** — React framework with server-side rendering
- **TypeScript** — Type-safe JavaScript
- **Tailwind CSS** — Utility-first CSS framework
- **SQLite via better-sqlite3** — Lightweight, file-based database

## Prerequisites

- Node.js 18+

## Installation

```bash
cd todo-app
npm install
```

## Running the App

```bash
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.

## API Endpoints

| Method | Endpoint | Description |
| ------ | ------------ | --------------------- |
| GET | `/api/todos` | Retrieve all todos |
| POST | `/api/todos` | Create a new todo |
| GET | `/api/todos/:id` | Retrieve a single todo |
| PUT | `/api/todos/:id` | Update a todo |
| DELETE | `/api/todos/:id` | Delete a todo |
