# KPMG Link Hub

Internal link dashboard for the Digital & Design team, built with React + Vite.

## 🚀 Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev
```

Then open **http://localhost:5173** in your browser.

## 📦 Build for Production

```bash
npm run build
```

Output will be in the `dist/` folder — ready to deploy anywhere.

## ➕ Adding Links

Open `src/LinkHub.jsx` and edit the `LINKS_DATA` array at the top of the file.

### Add a new group:
```js
{
  group: "Analytics",
  color: "#0091DA",   // any hex colour
  icon: "📊",
  links: [
    {
      title: "Google Analytics",
      url: "https://analytics.google.com",
      desc: "Site traffic & user data"
    }
  ]
}
```

### Add a link to an existing group:
Just add a new object inside that group's `links` array:
```js
{ title: "My Tool", url: "https://example.com", desc: "Short description" }
```

## 🎨 KPMG Brand Colours

| Name            | Hex       |
|-----------------|-----------|
| KPMG Blue       | #00338D   |
| KPMG Mid Blue   | #005EB8   |
| KPMG Light Blue | #0091DA   |
| KPMG Cobalt     | #483698   |
| KPMG Violet     | #7213EA   |
| KPMG Teal       | #00A3A1   |
