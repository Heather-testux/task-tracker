# Task Tracker

A beautiful and functional task tracking application built with React, Vite, and Tailwind CSS.

## Features

- ✅ Create multiple task categories
- ✅ Add, edit, and delete tasks
- ✅ Mark tasks as complete with visual strikethrough
- ✅ Track completion progress per category
- ✅ Collapse/expand categories
- ✅ Local storage persistence (your tasks are saved!)
- ✅ Beautiful, modern UI with smooth transitions
- ✅ Fully responsive design

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd task-tracker
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit `http://localhost:5173`

## Usage

### Adding a Category
1. Enter a category name in the "Add New Category" input field
2. Click "Add Category" or press Enter

### Managing Tasks
- **Add a task**: Type in the task input field within a category and click "Add" or press Enter
- **Complete a task**: Click the checkbox next to the task
- **Edit a task**: Click the "Edit" button, modify the text, and press Enter or click outside
- **Delete a task**: Click the "Delete" button

### Managing Categories
- **Collapse/Expand**: Click the arrow button in the category header
- **Delete category**: Click the ✕ button (confirms before deleting)

## Technology Stack

- **React** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Local Storage API** - Data persistence

## Project Structure

```
task-tracker/
├── src/
│   ├── components/
│   │   ├── Category.jsx      # Category container with tasks
│   │   └── TaskItem.jsx      # Individual task component
│   ├── hooks/
│   │   └── useLocalStorage.js # Custom hook for persistence
│   ├── App.jsx               # Main application component
│   ├── main.jsx              # Application entry point
│   └── index.css             # Tailwind imports and global styles
├── index.html
├── package.json
├── vite.config.js
└── tailwind.config.js
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## License

MIT

## Author

Created with ❤️ as a learning project

