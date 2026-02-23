# Shopping List App

A feature-rich shopping list application built with React that demonstrates controlled components, form handling, and dynamic filtering.

## Features

### 1. **Dynamic Search**
- Real-time search functionality that filters items as you type
- Live item count display showing matching results
- Case-insensitive search across item names

### 2. **Category Filtering**
- Filter items by category (Dairy, Bakery, Produce, Meat, etc.)
- "All" option to view all items
- Combined search and filter for powerful item discovery

### 3. **Add New Items**
- Controlled form to add new shopping items
- Category selection dropdown
- Input validation to prevent empty items
- Duplicate item detection
- Automatic form reset after adding item

### 4. **Item Management**
- Mark items as completed with checkbox
- Delete items from the list
- View total items and completed count
- Visual indication of completed items (strikethrough)

## Project Structure

```
shopping-list-app/
├── node_modules/
├── public/
│   └── index.html
├── src/
│   ├── App.js           # Main component with all functionality
│   ├── App.css          # Styling
│   ├── index.js         # Entry point
├── package.json
└── README.md
```

## Installation & Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm start
   ```

3. **Open in browser:**
   - The app will automatically open at `http://localhost:3000`

## How to Use

### Searching Items
1. Type in the "Search Items" input field
2. The list updates in real-time as you type
3. The search is case-insensitive

### Filtering by Category
1. Select a category from the "Filter by Category" dropdown
2. View only items in the selected category
3. Combine with search for advanced filtering

### Adding New Items
1. Enter the item name in the "Item Name" field
2. Select a category from the dropdown
3. Click "Add Item"
4. The item appears in the list immediately

### Managing Items
- **Mark Complete:** Check the checkbox next to an item
- **Remove Item:** Click the "Remove" button
- **View Summary:** See total items and completed count at the bottom

## Controlled Components

This app demonstrates React's controlled components pattern:

- **Search Input:** `searchTerm` state controls the input value
- **Filter Select:** `filterCategory` state controls the dropdown
- **Form Inputs:** `newItemName` and `newItemCategory` states control form fields
- **Item Checkboxes:** Event handlers update item completion status

## Key React Concepts Used

1. **State Management:** `useState` hook for managing application state
2. **Event Handling:** Form submissions, input changes, checkbox toggles
3. **Conditional Rendering:** Display messages based on filtered results
4. **List Rendering:** Dynamic list creation with `.map()`
5. **Form Validation:** Input validation before adding items
6. **Props:** Aria labels for accessibility

## Data Structure

Each shopping item has:
```javascript
{
  id: number,           // Unique identifier
  name: string,         // Item name
  category: string,     // Item category
  completed: boolean    // Completion status
}
```

## Initial Sample Data

The app comes with sample items across categories:
- **Dairy:** Milk, Eggs, Cheddar Cheese
- **Bakery:** Bread
- **Produce:** Apples, Bananas
- **Meat:** Chicken Breast, Ground Beef

## Styling

- Modern gradient header
- Responsive design for mobile devices
- Smooth transitions and hover effects
- Accessibility-focused (ARIA labels, semantic HTML)
- Color-coded category badges

## Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements

- Persistent storage with localStorage
- User authentication
- Shopping list sharing
- Item quantity tracking
- Price calculation
- Recipe integration

## Technologies

- **React 18:** UI library
- **CSS3:** Styling and animations
- **JavaScript ES6+:** Modern JavaScript features

---

**Created as part of React form handling practice**
