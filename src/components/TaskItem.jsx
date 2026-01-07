import { useState } from 'react';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

function TaskItem({ task, categoryId, onToggle, onEdit, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(task.text);

  const handleEdit = () => {
    if (editText.trim() && editText !== task.text) {
      onEdit(categoryId, task.id, editText);
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditText(task.text);
    setIsEditing(false);
  };

  return (
    <div className={`notebook-line-item flex items-center gap-3 px-2 transition-all duration-200 ${
      task.completed ? 'completed' : ''
    }`}>
      {/* Checkbox */}
      <Checkbox
        checked={task.completed}
        onCheckedChange={() => onToggle(categoryId, task.id)}
        className="transition-all flex-shrink-0"
      />

      {/* Task Text or Edit Input */}
      {isEditing ? (
        <Input
          type="text"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleEdit();
            if (e.key === 'Escape') handleCancel();
          }}
          onBlur={handleEdit}
          className="flex-1 add-task-notebook bg-transparent"
          style={{ fontFamily: 'Kalam, cursive' }}
          autoFocus
        />
      ) : (
        <span 
          className={`flex-1 text-base transition-all duration-200 ${
            task.completed 
              ? 'line-through text-gray-500' 
              : 'text-gray-800'
          }`}
          style={{ fontFamily: 'Kalam, cursive', fontWeight: '400' }}
        >
          {task.text}
        </span>
      )}

      {/* Action Buttons */}
      {!isEditing && (
        <div className="flex items-center gap-1 flex-shrink-0">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsEditing(true)}
            className="h-7 px-2 text-xs hover:bg-yellow-100/50"
            title="Edit task"
          >
            ✏️
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onDelete(categoryId, task.id)}
            className="h-7 px-2 text-xs hover:bg-red-100/50"
            title="Delete task"
          >
            🗑️
          </Button>
        </div>
      )}
    </div>
  );
}

export default TaskItem;

