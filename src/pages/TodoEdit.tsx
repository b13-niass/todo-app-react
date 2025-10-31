import { useNavigate, useParams } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { TodoForm } from '@/components/todos/TodoForm';
import { todoService } from '@/services/todoService';
import { TodoFormData } from '@/types/todo.types';
import { toast } from '@/hooks/useToast';
import { useState } from 'react';
import { useTodo } from '@/hooks/useTodos';
import { Loader2 } from 'lucide-react';

export function TodoEdit() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const { todo, loading: fetching, error } = useTodo(Number(id));

    const handleSubmit = async (data: TodoFormData) => {
        setLoading(true);
        try {
            await todoService.update(Number(id), data);
            toast({
                title: 'Succès',
                description: 'Todo modifié avec succès !',
            });
            navigate('/todos');
        } catch (err) {
            const error = err as { response?: { data?: { message?: string } } };
            toast({
                variant: 'destructive',
                title: 'Erreur',
                description: error.response?.data?.message || 'Impossible de modifier le todo',
            });
        } finally {
            setLoading(false);
        }
    };

    if (fetching) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        );
    }

    if (error || !todo) {
        return (
            <div className="text-center py-16">
                <p className="text-destructive">Erreur lors du chargement du todo</p>
            </div>
        );
    }

    return (
        <div className="max-w-2xl mx-auto">
            <Card>
                <CardHeader>
                    <CardTitle>Modifier le Todo</CardTitle>
                    <CardDescription>Mettez à jour les détails de votre tâche</CardDescription>
                </CardHeader>
                <CardContent>
                    <TodoForm
                        initialData={{
                            title: todo.title,
                            description: todo.description || '',
                            type: todo.type,
                            due_date: todo.due_date,
                            completed: todo.completed,
                        }}
                        onSubmit={handleSubmit}
                        isLoading={loading}
                        submitLabel="Mettre à jour"
                    />
                </CardContent>
            </Card>
        </div>
    );
}