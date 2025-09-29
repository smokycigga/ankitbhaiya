# 📊 Portfolio Dashboard

A responsive, modern portfolio dashboard built with **Next.js 15**, **React 19**, **Tailwind CSS 4**, and **Recharts** — designed for managing and analyzing stock trade data via CSV upload.

> Upload your trade history, visualize performance, filter by sector/date, and explore holdings with sortable/resizable tables.

---

## 🔧 Tech Stack

| Tech                     | Purpose                                 |
|--------------------------|------------------------------------------|
| **Next.js 15 (App Router)** | Full-stack React framework           |
| **React 19**             | UI library                              |
| **Tailwind CSS 4**       | Utility-first CSS styling               |
| **shadcn/ui**            | UI components with Radix & Tailwind     |
| **Recharts**             | Data visualizations (pie/line charts)   |
| **PapaParse**            | Fast client-side CSV parsing            |
| **IndexedDB (`idb`)**    | Persistent client-side storage          |
| **Sonner**               | Toast notifications                     |
| **Lucide Icons**         | Icon library                            |
| **Date-fns**             | Date utilities                          |

---

## 🚀 Features

- 📂 **CSV Upload**: Import trades via `.csv` (with symbol, shares, price, date)
- 📈 **Charts**:
  - **Pie Chart**: Allocation by value (top N + “Other” group)
  - **Line Chart**: Portfolio value over time (supports 10,000+ data points)
- 📊 **Holdings Table**:
  - Sortable columns
  - Paginated
  - Resizable headers
  - Centered & consistent layout
- 🔍 **Filters**:
  - Search by symbol
  - Filter by sector
  - Selectable date range
- 💾 **Persistence**: Uses IndexedDB to save trades locally
- 📱 **Responsive**: Mobile‑friendly with adaptive layout

---

## 🛠️ Setup

```bash
# 1. Clone the repo
git clone https://github.com/your-username/portfolio-dashboard.git
cd portfolio-dashboard

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

> Open `http://localhost:3000` in your browser.

---

## 📁 Folder Structure

```txt
.
├── 📁 app/
│   ├── 📁 portfolio/
│   │   ├── 📁 components/
│   │   │   ├── 📊 Charts.tsx              # Renders portfolio data visualizations (pie and line charts).
│   │   │   ├── 📤 FileUpload.tsx           # Handles CSV file uploads for trade data.
│   │   │   ├── 🔍 FiltersPanel.tsx          # UI for filtering portfolio data by symbol, sector, and date.
│   │   │   ├── 📋 HoldingsTable.tsx        # Displays portfolio holdings in a sortable, paginated table.
│   │   │   └── 🧾 PortfolioSummary.tsx      # Shows a summary of key portfolio metrics.
│   │   ├── 📁 context/
│   │   │   └── 📝 PortfolioContext.tsx     # Manages and provides global state for the portfolio.
│   │   ├── 📁 lib/
│   │   │   ├── 🗃️ db.ts                   # Logic for IndexedDB interactions (creating and managing the database).
│   │   │   ├── ➗ logic.ts                # Core business logic for portfolio calculations.
│   │   │   ├──  Mocks data for stock prices and sectors.
│   │   │   └── 📄 parser.ts               # CSV parsing logic using the papaparse library.
│   │   └── 📄 page.tsx                 # The main page for the portfolio dashboard.
│   ├── 🖼️ favicon.ico               # The website's favicon.
│   ├── 🎨 globals.css              # Global CSS styles for the application.
│   ├── 📑 layout.tsx               # The root layout for the application.
│   └── 📄 page.tsx                 # The home page for the application.
│
├── 📁 components/
│   └── 📁 ui/
│       ├── ✨ button.tsx              # A customizable button component.
│       ├── 📅 calendar.tsx             # A calendar component for date selection.
│       ├── 🃏 card.tsx                 # A card component with header, content, and footer.
│       ├── ⌨️ input.tsx                # A customizable input field component.
│       ├── 🏷️ label.tsx                 # A label component for form elements.
│       ├── 💬 popover.tsx              # A popover component for displaying content.
│       ├── 🔽 select.tsx               # A customizable select input component.
│       └── 🍽️ table.tsx                 # A table component with header, body, and footer.
│
├── 📁 lib/
│   └── 🛠️ utils.ts                  # Utility functions used throughout the application.
│
├── 📁 public/
│   ├── 📄 file.svg                 # SVG icon for the file upload component.
│   ├── 🌐 globe.svg                # SVG icon used in the application.
│   ├── ▲ next.svg                  # The Next.js logo.
│   ├── ▲ vercel.svg                # The Vercel logo.
│   └── 🖼️ window.svg                # SVG icon used in the application.
│
└── 📁 src/
    └── 📁 types/
        └── 📝 portfolio.d.ts           # TypeScript definitions for portfolio data.
```

---

## 🧠 Design Decisions

### 1. **Next.js App Router**
- Uses `/app` directory for routing and layout composition
- No backend/API — all logic runs client-side

### 2. **IndexedDB for Local Persistence**
- Trades are parsed and stored using `idb`
- Persists after refresh, works offline

### 3. **Charts Handling Large Data**
- Pie chart groups long-tail holdings into `"Other"`
- Line chart auto-samples large datasets + uses `Brush` to zoom/pan

### 4. **Resizable Table Columns**
- Table uses `<colgroup>` and mouse drag to resize headers
- Columns default to equal width, user-adjustable

### 5. **Fully Responsive**
- Mobile-friendly layouts using Tailwind utilities
- Some low-priority columns are hidden on small screens

---

## 📂 Sample CSV Format

```csv
symbol,shares,price,date
AAPL,10,172.35,2024-06-12
TSLA,5,225.40,2024-06-13
AAPL,-3,180.00,2024-07-01
```

- **`symbol`**: Ticker symbol (e.g., AAPL)
- **`shares`**: Positive for buy, negative for sell
- **`price`**: Per-share price at transaction
- **`date`**: Trade date in `YYYY-MM-DD`

---

## ✨ Author

Built with ❤️ by [Ankit Maurya](https://github.com/ankitmaurya-byte)


