import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { TodoForm } from '@/components/todos/TodoForm';
import { todoService } from '@/services/todoService';
import { TodoFormData } from '@/types/todo.types';
import { toast } from '@/hooks/useToast';
import { useState } from 'react';

export function TodoCreate() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (data: TodoFormData) => {
        setLoading(true);
        try {
            await todoService.create(data);
            toast({
                title: 'Succès',
                description: 'Todo créé avec succès !',
            });
            navigate('/todos');
        } catch (err) {
            const error = err as { response?: { data?: { message?: string } } };
            toast({
                variant: 'destructive',
                title: 'Erreur',
                description: error.response?.data?.message || 'Impossible de créer le todo',
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto">
            <Card>
                <CardHeader>
                    <CardTitle>Créer un nouveau Todo</CardTitle>
                    <CardDescription>Ajoutez une nouvelle tâche à votre liste</CardDescription>
                </CardHeader>
                <CardContent>
                    <TodoForm onSubmit={handleSubmit} isLoading={loading} submitLabel="Créer le Todo" />
                </CardContent>
            </Card>
        </div>
    );
}