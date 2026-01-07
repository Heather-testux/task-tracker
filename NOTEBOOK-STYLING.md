# Lined Notebook Paper Styling 📝

## What Changed

Your Work and Personal categories (and all categories!) now have a beautiful **lined notebook paper aesthetic**! Each task appears on its own line, just like writing in a real notebook.

## Visual Features

### 📄 Notebook Paper Design
- **Cream/off-white background** - Classic paper color (#fffef7)
- **Blue horizontal lines** - Spaced 40px apart like real notebook paper
- **Red vertical margin line** - Left side margin with subtle pink shading
- **Handwritten font** - Using Google's "Kalam" font for authentic handwritten look

### ✍️ Task Lines
- Each task sits perfectly on a horizontal line
- 40px height per task line (standard notebook spacing)
- Tasks align naturally like handwritten notes
- Hover effect shows subtle highlighting

### 🎨 Interactive Elements
- **Completed tasks** - Get a light blue background wash
- **Edit mode** - Input fields blend seamlessly with lines
- **Add task input** - Underlined style like writing on paper
- **Action buttons** - Small, unobtrusive edit/delete icons

## Technical Details

### CSS Classes Added:
1. **`.notebook-paper`** - Main container with lined paper effect
2. **`.notebook-line-item`** - Individual task on a line
3. **`.add-task-notebook`** - Input field styled for notebook
4. **`.completed`** - Styling for completed tasks

### Font:
- **Kalam** (Google Fonts) - Handwritten-style font
- Weights: 300 (light), 400 (regular), 700 (bold)
- Fallback: Comic Sans MS, cursive

### Line Specifications:
- **Line spacing**: 40px (matches standard ruled paper)
- **Line color**: #d1e3f8 (light blue)
- **Line thickness**: 1px
- **Margin line**: Red (#ffcccc) at 60px from left
- **Margin shading**: Subtle bisque gradient

## Files Modified

1. **src/index.css**
   - Added Google Fonts import for Kalam
   - Added `.notebook-paper` class with lined background
   - Added `.notebook-line-item` for task rows
   - Added `.add-task-notebook` for input styling
   - Added pseudo-element for margin line effect

2. **src/components/Category.jsx**
   - Added `notebook-paper` class to CardContent
   - Updated input placeholder to "Write a new task..."
   - Changed empty state message to match notebook theme
   - Removed Separator component (lines provide separation)
   - Changed spacing from `space-y-2` to `space-y-0` for seamless lines

3. **src/components/TaskItem.jsx**
   - Added `notebook-line-item` class to task container
   - Applied Kalam font to task text
   - Updated text size to 16px for better notebook feel
   - Removed colored borders/backgrounds
   - Simplified hover states to match paper aesthetic
   - Made buttons smaller and less intrusive

## How It Works

### The Lined Paper Effect
Created using CSS gradients:

```css
background-image: 
  /* Horizontal lines every 40px */
  linear-gradient(transparent, transparent 39px, #d1e3f8 39px, #d1e3f8 40px),
  /* Vertical margin line */
  linear-gradient(90deg, transparent 59px, #ffcccc 59px, #ffcccc 61px);
```

### The Margin Effect
Using a pseudo-element with gradient:

```css
.notebook-paper::before {
  /* Pink margin area on the left */
  background: linear-gradient(to right, rgba(255, 228, 196, 0.3) 0%, transparent 100%);
  border-right: 1px solid #ffcccc;
}
```

### Task Alignment
Each task div has `min-height: 40px` to align with the 40px line spacing, making tasks sit naturally on the lines.

## Before vs After

### Before:
- Tasks in white cards with borders
- Rounded corners and shadows
- Modern, clean look
- Separated by gaps

### After:
- Tasks on lined paper
- No borders or cards within categories
- Handwritten, personal feel
- Continuous lines like a real notebook

## Customization Options

Want to tweak the look? Here are some easy modifications:

### Change Line Color:
```css
/* In src/index.css, find #d1e3f8 and replace with: */
#ff0000  /* Red lines */
#000000  /* Black lines */
#90EE90  /* Green lines */
```

### Change Line Spacing:
```css
/* In src/index.css, change 40px to: */
background-size: 100% 30px;  /* Narrower spacing */
background-size: 100% 50px;  /* Wider spacing */
/* Also update min-height in .notebook-line-item */
```

### Change Font:
```css
/* Replace Kalam with another handwriting font: */
@import url('https://fonts.googleapis.com/css2?family=Caveat&display=swap');
font-family: 'Caveat', cursive;

/* Or: */
@import url('https://fonts.googleapis.com/css2?family=Indie+Flower&display=swap');
font-family: 'Indie Flower', cursive;
```

### Change Paper Color:
```css
/* In .notebook-paper, change background-color: */
background-color: #ffffff;  /* Pure white */
background-color: #fff9e6;  /* Warmer cream */
background-color: #f0f8ff;  /* Light blue tint */
```

## View It Live!

Visit **http://localhost:3000/** and check out your Work and Personal categories!

- Add some tasks to see them line up perfectly on the lines
- Try editing a task to see the seamless inline editing
- Complete a task to see the subtle wash effect
- Hover over tasks to see the gentle highlighting

## Perfect For:
- ✅ To-do lists
- ✅ Shopping lists  
- ✅ Daily journals
- ✅ Note-taking
- ✅ Study plans
- ✅ Brainstorming

Your task tracker now feels like a personal notebook! 📓✨

