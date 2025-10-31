import { Todo } from '@/types/todo.types';
import { TodoCard } from './TodoCard';

interface TodoListProps {
    todos: Todo[];
    onUpdate?: () => void;
}

export function TodoList({ todos }: TodoListProps) {
    if (todos.length === 0) {
        return (
            <div className="text-center py-8 text-muted-foreground">
                Aucun todo dans cette catégorie
            </div>
        );
    }

    return (
        <div className="space-y-3">
            {todos.map((todo) => (
                <TodoCard key={todo.id} todo={todo} />
            ))}
        </div>
    );
}