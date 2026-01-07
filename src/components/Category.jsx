import { useState } from 'react';
import TaskItem from './TaskItem';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';

function Category({ category, onAddTask, onToggleTask, onEditTask, onDeleteTask, onDeleteCategory }) {
  const [newTaskText, setNewTaskText] = useState('');
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedTimeOfDay, setSelectedTimeOfDay] = useState('morning');
  const [isExpanded, setIsExpanded] = useState(true);

  const handleAddTask = () => {
    if (newTaskText.trim()) {
      onAddTask(category.id, newTaskText, selectedDate, selectedTimeOfDay);
      setNewTaskText('');
    }
  };

  const completedCount = category.tasks.filter(task => task.completed).length;
  const totalCount = category.tasks.length;

  // Group tasks by date
  const tasksByDate = category.tasks.reduce((groups, task) => {
    const date = task.date || new Date().toISOString().split('T')[0];
    if (!groups[date]) {
      groups[date] = [];
    }
    groups[date].push(task);
    return groups;
  }, {});

  // Sort dates
  const sortedDates = Object.keys(tasksByDate).sort();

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
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.getTime() === today.getTime()) {
      return 'Today';
    } else if (date.getTime() === tomorrow.getTime()) {
      return 'Tomorrow';
    } else if (date.getTime() === yesterday.getTime()) {
      return 'Yesterday';
    } else {
      return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
    }
  };

  return (
    <Card className="overflow-hidden transition-all hover:shadow-xl duration-300">
      {/* Category Header */}
      <CardHeader className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white p-4">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <CardTitle className="text-xl font-bold mb-1">{category.name}</CardTitle>
            <CardDescription className="text-indigo-100">
              {totalCount === 0 
                ? '✨ No tasks yet'
                : (
                  <span className="flex items-center gap-2">
                    <Badge variant="secondary" className="bg-white/20 text-white hover:bg-white/30">
                      {completedCount}/{totalCount}
                    </Badge>
                    <span>completed</span>
                  </span>
                )
              }
            </CardDescription>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsExpanded(!isExpanded)}
              className="text-white hover:bg-white/20 transition-all duration-200"
              title={isExpanded ? 'Collapse' : 'Expand'}
            >
              <span className="text-lg">{isExpanded ? '▼' : '▶'}</span>
            </Button>
            <Dialog>
              <DialogTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-white hover:bg-red-500/50 transition-all duration-200"
                  title="Delete category"
                >
                  ✕
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Delete Category</DialogTitle>
                  <DialogDescription>
                    Are you sure you want to delete "{category.name}" and all its tasks? This action cannot be undone.
                  </DialogDescription>
                </DialogHeader>
                <DialogFooter>
                  <Button variant="outline" onClick={(e) => e.preventDefault()}>
                    Cancel
                  </Button>
                  <Button 
                    variant="destructive" 
                    onClick={() => {
                      onDeleteCategory(category.id);
                    }}
                  >
                    Delete
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </CardHeader>

      {/* Category Content */}
      {isExpanded && (
        <CardContent className="p-0 notebook-paper">
          {/* Add Task Form */}
          <div className="mb-2">
            <div className="flex gap-2 items-center mb-2">
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="px-3 py-1 border border-gray-300 rounded text-sm bg-white"
                style={{ fontFamily: 'Kalam, cursive' }}
              />
              <select
                value={selectedTimeOfDay}
                onChange={(e) => setSelectedTimeOfDay(e.target.value)}
                className="px-3 py-1 border border-gray-300 rounded text-sm bg-white"
                style={{ fontFamily: 'Kalam, cursive' }}
              >
                <option value="morning">🌅 Morning</option>
                <option value="afternoon">☀️ Afternoon</option>
                <option value="evening">🌙 Evening</option>
              </select>
            </div>
            <div className="flex gap-2 items-center">
              <Input
                type="text"
                value={newTaskText}
                onChange={(e) => setNewTaskText(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleAddTask()}
                placeholder="Write a new task..."
                className="add-task-notebook flex-1 bg-transparent"
              />
              <Button
                onClick={handleAddTask}
                disabled={!newTaskText.trim()}
                size="sm"
                className="shadow-sm hover:shadow-md"
              >
                Add
              </Button>
            </div>
          </div>

          {/* Task List Grouped by Day and Time */}
          <div className="max-h-96 overflow-y-auto mt-4">
            {category.tasks.length === 0 ? (
              <div className="text-center py-8">
                <div className="text-4xl mb-2">📝</div>
                <p className="text-gray-500 text-sm" style={{ fontFamily: 'Kalam, cursive' }}>
                  No tasks yet - write your first one!
                </p>
              </div>
            ) : (
              sortedDates.map(date => {
                const timeGroups = groupTasksByTime(tasksByDate[date]);
                return (
                  <div key={date} className="mb-6">
                    {/* Day Header */}
                    <div 
                      className="sticky top-0 z-10 py-2 px-2 mb-2"
                      style={{ 
                        fontFamily: 'Kalam, cursive',
                        fontWeight: '700',
                        fontSize: '18px',
                        color: '#4a5568',
                        background: 'linear-gradient(to bottom, #fffef7 0%, #fffef7 80%, transparent 100%)',
                      }}
                    >
                      📅 {formatDate(date)}
                      <span className="text-sm font-normal text-gray-500 ml-2">
                        ({tasksByDate[date].filter(t => t.completed).length}/{tasksByDate[date].length})
                      </span>
                    </div>
                    
                    {/* Time of Day Groups */}
                    {timeGroups.map(({ time, tasks }) => (
                      <div key={time} className="mb-4 ml-4">
                        {/* Time of Day Header */}
                        <div 
                          className="text-sm font-semibold text-gray-600 mb-1 flex items-center gap-2"
                          style={{ fontFamily: 'Kalam, cursive' }}
                        >
                          <span>{getTimeIcon(time)}</span>
                          <span>{formatTimeLabel(time)}</span>
                          <span className="text-xs text-gray-400">
                            ({tasks.filter(t => t.completed).length}/{tasks.length})
                          </span>
                        </div>
                        
                        {/* Tasks for this time */}
                        <div className="space-y-0">
                          {tasks.map(task => (
                            <TaskItem
                              key={task.id}
                              task={task}
                              categoryId={category.id}
                              onToggle={onToggleTask}
                              onEdit={onEditTask}
                              onDelete={onDeleteTask}
                            />
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                );
              })
            )}
          </div>
        </CardContent>
      )}
    </Card>
  );
}

export default Category;

