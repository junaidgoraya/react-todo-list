# React To-Do List Application

A fully functional To-Do List application built with React.js, demonstrating proper React fundamentals including functional components, state management, event handling, props, and conditional rendering.

## Features

### Core Functionality
- ✅ **Add Tasks**: Users can add new tasks through an input field
- ✅ **Display Tasks**: All tasks are shown in a clean, styled list format
- ✅ **Mark as Completed**: Users can mark tasks as completed with visual strikethrough indication
- ✅ **Delete Tasks**: Users can delete any task instantly
- ✅ **Empty State**: Professional empty state message when no tasks exist
- ✅ **Task Counter**: Shows total, pending, and completed task statistics

### Bonus Features
- 💾 **Local Storage Integration**: Tasks persist across page refreshes
- ✏️ **Edit Tasks**: Users can edit existing tasks
- 🔍 **Filter Tasks**: Filter by All, Pending, or Completed tasks

## Tech Stack

- **React.js** (Functional Components)
- **useState Hook** for state management
- **useEffect Hook** for localStorage integration
- **Vite** as build tool
- **CSS** for styling (no external CSS frameworks)

## Project Structure

```
react-todo-list/
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── components/
│   │   ├── TodoForm.jsx    # Component for adding new tasks
│   │   ├── TodoList.jsx    # Component for displaying task list
│   │   └── TodoItem.jsx    # Component for individual task items
│   ├── App.jsx             # Main application component with state management
│   ├── App.css             # Application-specific styles
│   ├── index.css           # Global styles
│   └── main.jsx            # Application entry point
├── index.html
├── package.json
└── README.md
```

## Installation

1. Clone the repository
2. Install dependencies:
```bash
npm install
```

## Running the Application

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## Building for Production

Build the application for production:
```bash
npm run build
```

## React Concepts Demonstrated

- **Functional Components**: All components are written as functional components
- **useState Hook**: Used for managing component state (tasks, input, filters, editing)
- **useEffect Hook**: Used for localStorage synchronization
- **Props**: Data and callback functions passed between components
- **Event Handling**: Form submission, button clicks, checkbox changes
- **Conditional Rendering**: Empty state, editing mode, completed status
- **Array.map()**: Rendering lists of tasks
- **Immutable State Updates**: Proper state updates without direct mutation
- **Component Composition**: Breaking down UI into reusable components

## Key Components

### TodoForm.jsx
- Handles task input and submission
- Validates empty tasks
- Clears input after submission

### TodoItem.jsx
- Displays individual task with checkbox, text, and action buttons
- Handles task completion toggle
- Supports edit mode with inline editing
- Handles task deletion

### TodoList.jsx
- Renders list of tasks or empty state
- Maps through filtered tasks
- Passes callbacks to child components

### App.jsx
- Main state management (tasks, filter)
- localStorage integration
- Filter logic (All/Pending/Completed)
- Task statistics calculation
- Coordinates all child components

## UI/UX Features

- **Modern Design**: Professional gradient background with card layout
- **Responsive**: Works on desktop, tablet, and mobile devices
- **Smooth Animations**: Slide-in and fade-in animations
- **Accessibility**: Proper ARIA labels and keyboard navigation
- **Visual Feedback**: Hover states, focus states, and transitions
- **Color Coding**: Different visual states for completed tasks

## Browser Compatibility

Works in all modern browsers that support:
- ES6+ JavaScript
- CSS Grid and Flexbox
- CSS Custom Properties
- LocalStorage API

## License

This project is open source and available for educational purposes.
