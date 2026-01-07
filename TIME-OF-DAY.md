# Time of Day Organization ⏰

## Overview

You can now specify **when during the day** you want to do each task! Organize your tasks into Morning, Afternoon, and Evening time slots for better daily planning.

## Features

### 🌅 Morning Tasks
- Breakfast routines
- Morning workouts
- Early meetings
- Start-of-day priorities

### ☀️ Afternoon Tasks
- Lunch appointments
- Midday errands
- Afternoon meetings
- Peak productivity work

### 🌙 Evening Tasks
- Dinner plans
- Evening exercise
- Night routines
- Relaxation activities

## How to Use

### Adding Tasks with Time

1. **Select a date** (when you want to do it)
2. **Choose time of day** from dropdown:
   - 🌅 Morning
   - ☀️ Afternoon
   - 🌙 Evening
3. **Type your task**
4. **Click Add**

The task appears in the appropriate time section!

### Visual Organization

```
📅 Today (3/6)

  🌅 Morning (1/2)
    ☑ Morning workout
    ☐ Team standup

  ☀️ Afternoon (0/3)
    ☐ Client meeting
    ☐ Lunch with Sarah
    ☐ Grocery shopping

  🌙 Evening (0/1)
    ☐ Read book
```

## Where You'll See It

### In Categories
Each category now groups tasks by:
1. **Day** (Today, Tomorrow, etc.)
2. **Time of Day** (Morning, Afternoon, Evening)
3. **Individual tasks** under each time

### In Daily Summary
The summary card also shows time-of-day organization:
- See all morning tasks across categories
- View afternoon plans
- Check evening schedule

## Smart Default

- **Default time:** Morning
- New tasks default to morning unless you change it
- Change the dropdown before adding to set different times

## Benefits

### ⏰ Better Time Management
- Know when to do each task
- Balance your day
- Avoid overloading one part of day

### 📊 Visual Clarity
- Icons make it easy to scan (🌅☀️🌙)
- Completion counts per time slot
- Clear hierarchy: Day → Time → Tasks

### 🎯 Realistic Planning
- Morning person? Pack morning with tasks
- Night owl? Schedule evening tasks
- Match tasks to your energy levels

## Example Planning

### Work Day
```
Work Category
📅 Monday, Jan 8

  🌅 Morning
    ☐ Check emails
    ☐ Team standup
    ☐ Code review

  ☀️ Afternoon
    ☐ Client presentation
    ☐ Deploy to production
    ☐ Documentation update

  🌙 Evening
    ☐ Review tomorrow's schedule
```

### Personal Day
```
Personal Category
📅 Saturday, Jan 13

  🌅 Morning
    ☐ Sleep in
    ☐ Farmers market

  ☀️ Afternoon
    ☐ Hiking trail
    ☐ Picnic lunch

  🌙 Evening
    ☐ Movie night
    ☐ Meal prep
```

### Balanced Day
```
📅 Today

  🌅 Morning (2 tasks)
    ☐ Workout         [Personal]
    ☐ Team meeting    [Work]

  ☀️ Afternoon (3 tasks)
    ☐ Client call     [Work]
    ☐ Buy groceries   [Shopping]
    ☐ Doctor appt     [Personal]

  🌙 Evening (1 task)
    ☐ Dinner prep     [Personal]
```

## Task Distribution

### Completion Tracking

Each time slot shows progress:
- **Morning (2/3)** - 2 completed out of 3
- **Afternoon (0/2)** - None completed yet
- **Evening (1/1)** - All done!

### Daily Summary View

See your day at a glance:
```
📊 Daily Summary
🔵 Today (3/6 tasks)

  🌅 Morning [1/2]
    ☑ Workout
    ☐ Emails

  ☀️ Afternoon [0/3]
    ☐ Meetings
    ☐ Errands  
    ☐ Shopping

  🌙 Evening [0/1]
    ☐ Relaxation
```

## Time Slot Details

### 🌅 Morning
**Typical times:** 6am - 12pm
**Best for:**
- High-energy tasks
- Important meetings
- Creative work
- Exercise routines
- Planning activities

### ☀️ Afternoon
**Typical times:** 12pm - 6pm
**Best for:**
- Collaborative work
- Meetings
- Errands
- Social activities
- Routine tasks

### 🌙 Evening
**Typical times:** 6pm - 12am
**Best for:**
- Relaxation
- Personal time
- Light tasks
- Meal prep
- Unwinding activities

## Flexible Interpretation

**Note:** These time slots are flexible!
- Define "morning" however works for you
- Night shift? "Morning" can be your evening
- Adjust to your personal schedule
- No strict time boundaries

## Migration Notes

**Existing Tasks:**
- Tasks created before this update default to "Morning"
- They'll appear under Morning sections
- Edit or delete and re-add to change time
- No data is lost!

## Technical Details

### Data Structure

Each task now includes `timeOfDay`:

```javascript
{
  id: "uuid-123",
  text: "Team meeting",
  completed: false,
  date: "2026-01-08",
  timeOfDay: "morning"  // NEW: morning, afternoon, or evening
}
```

### Sorting Order

Tasks display in this hierarchy:
1. Date (chronological)
2. Time of day (morning → afternoon → evening)
3. Creation order (within each time)

### Grouping Logic

```javascript
const groupTasksByTime = (tasks) => {
  const grouped = {
    morning: [],
    afternoon: [],
    evening: []
  };
  
  tasks.forEach(task => {
    const time = task.timeOfDay || 'morning';
    grouped[time].push(task);
  });
  
  return grouped;
};
```

## Files Modified

### 1. **src/App.jsx**
- Updated `addTask()` to accept `timeOfDay` parameter
- Tasks now store time preference
- Defaults to 'morning' if not specified

### 2. **src/components/Category.jsx**
- Added time-of-day dropdown selector
- Implemented `groupTasksByTime()` function
- Added time section headers with icons
- Shows completion count per time slot
- Hierarchical display: Day → Time → Tasks

### 3. **src/components/DailySummary.jsx**
- Updated to show time-of-day groups
- Added time icons and labels
- Shows progress per time slot
- Maintains same structure as categories

## Keyboard Navigation

- **Tab** - Navigate through controls
- **Arrow keys** - Select time in dropdown
- **Enter** - Add task
- **Space** - Check/uncheck tasks

## Accessibility

✅ **Semantic HTML** - Proper structure
✅ **Icon + Text** - Icons paired with labels
✅ **Clear hierarchy** - Day → Time → Task
✅ **Screen reader friendly** - Descriptive labels
✅ **Keyboard accessible** - All features work without mouse

## Tips & Best Practices

### Energy Matching
- **High energy tasks** → Morning
- **Collaborative tasks** → Afternoon  
- **Low energy tasks** → Evening

### Balance Your Day
- Don't overload one time slot
- Spread tasks across the day
- Leave buffer time between tasks

### Realistic Estimates
- Morning: 2-4 tasks
- Afternoon: 3-5 tasks
- Evening: 1-3 tasks

### Daily Review
- Check morning tasks at breakfast
- Review afternoon at lunch
- Plan evening after work

## Common Use Cases

### Student Schedule
```
🌅 Morning: Classes
☀️ Afternoon: Study, homework
🌙 Evening: Extracurriculars, relax
```

### Remote Worker
```
🌅 Morning: Deep work, focused tasks
☀️ Afternoon: Meetings, collaboration
🌙 Evening: Admin, planning
```

### Parent Schedule
```
🌅 Morning: Kids school prep, breakfast
☀️ Afternoon: Errands, appointments
🌙 Evening: Dinner, family time
```

### Entrepreneur
```
🌅 Morning: Strategy, important work
☀️ Afternoon: Client calls, networking
🌙 Evening: Admin, email, planning
```

## Future Enhancements (Ideas)

Potential additions:
- **Custom time slots** - Add your own (e.g., "Late Night")
- **Time estimates** - Add duration to tasks
- **Time conflicts** - Warn about overlaps
- **Recurring patterns** - "Every morning"
- **Auto-suggest** - Learn your patterns
- **Time blocking** - Visual calendar view

## Live Now! 🎉

Visit **http://localhost:3000/**

### Try It Out:

1. **Open a category** (Work or Personal)
2. **See the time dropdown** next to date picker
3. **Select "Morning"** from dropdown
4. **Add a task** like "Check emails"
5. **Change to "Afternoon"**
6. **Add another task** like "Lunch meeting"
7. **See tasks grouped** by time of day!
8. **Check the Daily Summary** to see all times across categories

Your task tracker now has **three-level organization**:
1. 📅 **Day** - When to do it
2. ⏰ **Time** - What part of day
3. 📝 **Task** - What to do

Perfect for realistic, balanced daily planning! ✨

