import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';

function DailySummary({ categories, onToggleTask }) {
  const [isExpanded, setIsExpanded] = useState(true);
  const daysToShow = 7; // Fixed to 7 days for weekly view

  // Collect all tasks from all categories
  const allTasks = categories.flatMap(category => 
    category.tasks.map(task => ({
      ...task,
      categoryId: category.id,
      categoryName: category.name
    }))
  );

  // Group tasks by date
  const tasksByDate = allTasks.reduce((groups, task) => {
    const date = task.date || new Date().toISOString().split('T')[0];
    if (!groups[date]) {
      groups[date] = [];
    }
    groups[date].push(task);
    return groups;
  }, {});

  // Generate array of next N days
  const getNextDays = (numDays) => {
    const days = [];
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    for (let i = 0; i < numDays; i++) {
      const date = new Date(today);
      date.setDate(date.getDate() + i);
      days.push(date.toISOString().split('T')[0]);
    }
    return days;
  };

  const nextDays = getNextDays(daysToShow);

  // Group tasks by time of day
  const groupTasksByTime = (tasks) => {
    const timeOrder = ['morning', 'afternoon', 'evening'];
    const grouped = {
      morning: [],
      afternoon: [],
      evening: []
    };
    
    tasks.forEach(task => {
      const time = task.timeOfDay || 'morning';
      grouped[time].push(task);
    });
    
    return timeOrder.map(time => ({
      time,
      tasks: grouped[time]
    })).filter(group => group.tasks.length > 0);
  };

  // Get icon for time of day
  const getTimeIcon = (time) => {
    switch(time) {
      case 'morning': return '🌅';
      case 'afternoon': return '☀️';
      case 'evening': return '🌙';
      default: return '⏰';
    }
  };

  // Format time label
  const formatTimeLabel = (time) => {
    return time.charAt(0).toUpperCase() + time.slice(1);
  };

  // Format date for display
  const formatDate = (dateStr) => {
    const date = new Date(dateStr + 'T00:00:00');
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    if (date.getTime() === today.getTime()) {
      return { label: 'Today', color: 'bg-blue-500' };
    } else if (date.getTime() === tomorrow.getTime()) {
      return { label: 'Tomorrow', color: 'bg-green-500' };
    } else {
      const dayName = date.toLocaleDateString('en-US', { weekday: 'long' });
      const shortDate = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      return { label: `${dayName}, ${shortDate}`, color: 'bg-indigo-500' };
    }
  };

  // Get category color
  const getCategoryColor = (categoryName) => {
    const colors = {
      'Work': 'bg-purple-100 text-purple-800 border-purple-300',
      'Personal': 'bg-blue-100 text-blue-800 border-blue-300',
      'Shopping': 'bg-green-100 text-green-800 border-green-300',
      'Health': 'bg-red-100 text-red-800 border-red-300',
      'default': 'bg-gray-100 text-gray-800 border-gray-300'
    };
    return colors[categoryName] || colors['default'];
  };

  const totalTasks = allTasks.length;
  const completedTasks = allTasks.filter(t => t.completed).length;

  return (
    <Card className="mb-8 animate-slide-in shadow-lg border-2 border-indigo-200">
      <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 border-b-2 border-indigo-200">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <CardTitle className="text-2xl font-bold text-gray-800 flex items-center gap-2">
              📊 Weekly Summary
              <Badge variant="secondary" className="ml-2">
                {completedTasks}/{totalTasks} completed
              </Badge>
            </CardTitle>
            <CardDescription className="mt-1">
              Your week at a glance - 7 days of tasks organized by time of day
            </CardDescription>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsExpanded(!isExpanded)}
            className="transition-all duration-200"
          >
            <span className="text-xl">{isExpanded ? '▼' : '▶'}</span>
          </Button>
        </div>
      </CardHeader>

      {isExpanded && (
        <CardContent className="p-6">
          {/* Grid container for 7 day columns - no horizontal scroll */}
          <div className="grid grid-cols-7 gap-2">
            {nextDays.map(date => {
              const tasksForDay = tasksByDate[date] || [];
              const { label, color } = formatDate(date);
              const dayCompleted = tasksForDay.filter(t => t.completed).length;
              const dayTotal = tasksForDay.length;
              const timeGroups = groupTasksByTime(tasksForDay);

              return (
                <div 
                  key={date} 
                  className="border-2 rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow flex flex-col"
                  style={{ borderColor: color.replace('bg-', '#') }}
                >
                  {/* Day Column Header */}
                  <div className={`${color} text-white p-2 border-b-2 text-center`} style={{ borderColor: color.replace('bg-', '#') }}>
                    <div className="font-bold text-sm mb-1 truncate">{label}</div>
                    <Badge variant="secondary" className="bg-white/20 text-white hover:bg-white/30 border-0 text-xs">
                      {dayCompleted}/{dayTotal}
                    </Badge>
                  </div>

                  {/* Day Column Content */}
                  <div className="p-2 bg-white flex-1 overflow-y-auto max-h-96">
                    {tasksForDay.length === 0 ? (
                      <p className="text-gray-400 text-xs italic text-center py-4" style={{ fontFamily: 'Kalam, cursive' }}>
                        No tasks
                      </p>
                    ) : (
                      <div className="space-y-2">
                        {timeGroups.map(({ time, tasks }) => (
                          <div key={time}>
                            {/* Time of Day Label */}
                            <div className="flex items-center gap-1 mb-1 pb-1 border-b border-gray-200">
                              <span className="text-sm">{getTimeIcon(time)}</span>
                              <span className="text-xs font-semibold text-gray-700 truncate" style={{ fontFamily: 'Kalam, cursive' }}>
                                {formatTimeLabel(time)}
                              </span>
                            </div>
                            
                            {/* Tasks for this time */}
                            <div className="space-y-1 mb-2">
                              {tasks.map(task => (
                                <div
                                  key={task.id}
                                  className={`flex items-start gap-1 p-1 rounded border transition-all ${
                                    task.completed
                                      ? 'bg-green-50 border-green-200'
                                      : 'bg-gray-50 border-gray-200 hover:border-indigo-300'
                                  }`}
                                >
                                  <Checkbox
                                    checked={task.completed}
                                    onCheckedChange={() => onToggleTask(task.categoryId, task.id)}
                                    className="flex-shrink-0 mt-0.5 h-3 w-3"
                                  />
                                  <div className="flex-1 min-w-0">
                                    <span
                                      className={`block text-xs leading-tight ${
                                        task.completed ? 'line-through text-gray-500' : 'text-gray-800'
                                      }`}
                                      style={{ fontFamily: 'Kalam, cursive' }}
                                      title={task.text}
                                    >
                                      {task.text}
                                    </span>
                                    <Badge
                                      className={`${getCategoryColor(task.categoryName)} text-[10px] px-1 py-0 border mt-0.5 inline-block`}
                                      title={task.categoryName}
                                    >
                                      {task.categoryName.substring(0, 4)}
                                    </Badge>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      )}
    </Card>
  );
}

export default DailySummary;

