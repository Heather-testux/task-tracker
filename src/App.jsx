import { useState } from 'react';
import { useLocalStorage } from './hooks/useLocalStorage';
import Category from './components/Category';
import DailySummary from './components/DailySummary';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

function App() {
  // Load categories from localStorage, or use default categories
  const [categories, setCategories] = useLocalStorage('taskTrackerCategories', [
    {
      id: crypto.randomUUID(),
      name: 'Work',
      tasks: []
    },
    {
      id: crypto.randomUUID(),
      name: 'Personal',
      tasks: []
    }
  ]);

  const [newCategoryName, setNewCategoryName] = useState('');

  // Category CRUD functions
  const addCategory = (name) => {
    if (!name.trim()) return;
    
    const newCategory = {
      id: crypto.randomUUID(),
      name: name.trim(),
      tasks: []
    };
    
    setCategories([...categories, newCategory]);
    setNewCategoryName('');
  };

  const deleteCategory = (categoryId) => {
    if (window.confirm('Are you sure you want to delete this category and all its tasks?')) {
      setCategories(categories.filter(cat => cat.id !== categoryId));
    }
  };

  // Task CRUD functions
  const addTask = (categoryId, taskText, taskDate, timeOfDay) => {
    if (!taskText.trim()) return;
    
    const newTask = {
      id: crypto.randomUUID(),
      text: taskText.trim(),
      completed: false,
      createdAt: Date.now(),
      date: taskDate || new Date().toISOString().split('T')[0], // Store as YYYY-MM-DD
      timeOfDay: timeOfDay || 'morning' // morning, afternoon, or evening
    };
    
    setCategories(categories.map(cat => 
      cat.id === categoryId 
        ? { ...cat, tasks: [...cat.tasks, newTask] }
        : cat
    ));
  };

  const toggleTask = (categoryId, taskId) => {
    setCategories(categories.map(cat => 
      cat.id === categoryId
        ? {
            ...cat,
            tasks: cat.tasks.map(task =>
              task.id === taskId
                ? { ...task, completed: !task.completed }
                : task
            )
          }
        : cat
    ));
  };

  const editTask = (categoryId, taskId, newText) => {
    if (!newText.trim()) return;
    
    setCategories(categories.map(cat => 
      cat.id === categoryId
        ? {
            ...cat,
            tasks: cat.tasks.map(task =>
              task.id === taskId
                ? { ...task, text: newText.trim() }
                : task
            )
          }
        : cat
    ));
  };

  const deleteTask = (categoryId, taskId) => {
    setCategories(categories.map(cat => 
      cat.id === categoryId
        ? { ...cat, tasks: cat.tasks.filter(task => task.id !== taskId) }
        : cat
    ));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 animate-fade-in">
          <h1 className="text-5xl font-bold text-gray-800 mb-2">📋 Task Tracker</h1>
          <p className="text-gray-600 text-lg">Organize your tasks by category and boost your productivity</p>
        </div>

        {/* Tabbed Interface */}
        <Tabs defaultValue="summary" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-8">
            <TabsTrigger value="summary" className="text-lg">
              📊 Weekly Summary
            </TabsTrigger>
            <TabsTrigger value="categories" className="text-lg">
              📝 My Tasks
            </TabsTrigger>
          </TabsList>

          {/* Summary Tab */}
          <TabsContent value="summary" className="mt-0">
            {/* Daily Summary */}
            {categories.length > 0 && categories.some(cat => cat.tasks.length > 0) ? (
              <DailySummary 
                categories={categories}
                onToggleTask={toggleTask}
              />
            ) : (
              <Card className="text-center py-16 animate-fade-in">
                <CardContent className="pt-6">
                  <div className="text-6xl mb-4">📊</div>
                  <CardTitle className="text-gray-500 mb-2">No tasks yet</CardTitle>
                  <CardDescription>
                    Switch to "My Tasks" tab to add categories and tasks!
                  </CardDescription>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* Categories/Tasks Tab */}
          <TabsContent value="categories" className="mt-0">
            {/* Add Category Form */}
            <Card className="mb-8 animate-slide-in">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span>➕</span> Add New Category
                </CardTitle>
                <CardDescription>
                  Create a new category to organize your tasks
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex gap-2">
                  <Input
                    type="text"
                    value={newCategoryName}
                    onChange={(e) => setNewCategoryName(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && addCategory(newCategoryName)}
                    placeholder="Enter category name (e.g., Work, Personal, Shopping)..."
                    className="transition-all"
                  />
                  <Button
                    onClick={() => addCategory(newCategoryName)}
                    disabled={!newCategoryName.trim()}
                    className="shadow-sm hover:shadow-md"
                  >
                    Add Category
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Categories Grid */}
            {categories.length === 0 ? (
              <Card className="text-center py-16 animate-fade-in">
                <CardContent className="pt-6">
                  <div className="text-6xl mb-4">📝</div>
                  <CardTitle className="text-gray-500 mb-2">No categories yet</CardTitle>
                  <CardDescription>
                    Add your first category above to get started organizing your tasks!
                  </CardDescription>
                </CardContent>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {categories.map((category, index) => (
                  <div key={category.id} className="animate-slide-in" style={{ animationDelay: `${index * 0.1}s` }}>
                    <Category
                      category={category}
                      onAddTask={addTask}
                      onToggleTask={toggleTask}
                      onEditTask={editTask}
                      onDeleteTask={deleteTask}
                      onDeleteCategory={deleteCategory}
                    />
                  </div>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

export default App;

