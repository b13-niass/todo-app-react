import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { todoService } from '@/services/todoService';
import { TodosGrouped } from '@/types/todo.types';
import { Button } from '@/components/ui/button';
import { Plus, Loader2 } from 'lucide-react';
import { TodoCategory } from '@/components/todos/TodoCategory';

export function TodosIndex() {
    const [todos, setTodos] = useState<TodosGrouped | null>(null);
    const [loading, setLoading] = useState(true);
    const { isAuthenticated } = useAuth();

    useEffect(() => {
        loadTodos();
    }, []);

    const loadTodos = async () => {
        try {
            const response = await todoService.getAll();
            setTodos(response.data);
        } catch (error) {
            console.error('Error loading todos:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        );
    }

    const hasNoTodos =
        !todos ||
        (todos.work.length === 0 && todos.personal.length === 0 && todos.other.length === 0);

    return (
        <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Mes Todos</h1>
                    <p className="text-muted-foreground mt-1">
                        Gérez et organisez vos tâches efficacement
                    </p>
                </div>

                {isAuthenticated ? (
                    <Link to="/todos/create">
                        <Button size="lg" className="w-full sm:w-auto">
                            <Plus className="h-5 w-5 mr-2" />
                            Ajouter un Todo
                        </Button>
                    </Link>
                ) : (
                    <Link to="/login">
                        <Button size="lg" className="w-full sm:w-auto">
                            Connectez-vous pour ajouter des Todos
                        </Button>
                    </Link>
                )}
            </div>

            {hasNoTodos ? (
                <div className="text-center py-16">
                    <div className="mx-auto w-24 h-24 bg-muted rounded-full flex items-center justify-center mb-4">
                        <Plus className="h-12 w-12 text-muted-foreground" />
                    </div>
                    <h3 className="text-xl font-medium text-gray-900">Aucun todo pour le moment</h3>
                    <p className="text-muted-foreground mt-2">Commencez par créer votre premier todo !</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {todos.work.length > 0 && (
                        <TodoCategory type="work" title="Travail" todos={todos.work} onUpdate={loadTodos} />
                    )}
                    {todos.personal.length > 0 && (
                        <TodoCategory
                            type="personal"
                            title="Personnel"
                            todos={todos.personal}
                            onUpdate={loadTodos}
                        />
                    )}
                    {todos.other.length > 0 && (
                        <TodoCategory type="other" title="Autre" todos={todos.other} onUpdate={loadTodos} />
                    )}
                </div>
            )}
        </div>
    );
}