# Unoptimized

[![Netlify Status](https://api.netlify.com/api/v1/badges/1494a09c-f54e-46c3-963b-6a07b2c23d0d/deploy-status)](https://app.netlify.com/projects/unoptimized/deploys)

Source for [isakfarah.xyz](https://isakfarah.xyz), a personal blog built with Next.js, MDX and Tailwind CSS, and deployed on Netlify.

## Development

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm run lint
```

## Writing a post

Add an `.mdx` file to `content/`. The filename becomes the URL slug.

```mdx
---
title: "Post title"
date: "2026-01-31"
description: "One-line summary."
category: "tech"
tags: ["java", "backend"]
---
```

Keep the quotes around `date`. `category` is `tech`, `running` or `world`; `tags` is optional and falls back to the category.
