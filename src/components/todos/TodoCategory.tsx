import { Todo, TodoType } from '@/types/todo.types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { TodoCard } from './TodoCard';
import { todoService } from '@/services/todoService';
import { toast } from '@/hooks/useToast';

interface TodoCategoryProps {
    type: TodoType;
    title: string;
    todos: Todo[];
    onUpdate: () => void;
}

const categoryColors = {
    work: {
        bg: 'from-blue-50 to-blue-100',
        badge: 'bg-blue-200 text-blue-800',
        title: 'text-blue-700',
    },
    personal: {
        bg: 'from-purple-50 to-purple-100',
        badge: 'bg-purple-200 text-purple-800',
        title: 'text-purple-700',
    },
    other: {
        bg: 'from-gray-50 to-gray-100',
        badge: 'bg-gray-200 text-gray-800',
        title: 'text-gray-700',
    },
};

export function TodoCategory({ type, title, todos, onUpdate }: TodoCategoryProps) {
    const colors = categoryColors[type];

    const handleDelete = async (id: number) => {
        if (!confirm('Êtes-vous sûr de vouloir supprimer ce todo ?')) {
            return;
        }

        try {
            await todoService.delete(id);
            toast({
                title: 'Succès',
                description: 'Todo supprimé avec succès',
            });
            onUpdate();
        } catch {
            toast({
                variant: 'destructive',
                title: 'Erreur',
                description: 'Impossible de supprimer le todo',
            });
        }
    };

    return (
        <Card className="overflow-hidden">
            <CardHeader className={`bg-gradient-to-r ${colors.bg} border-b`}>
                <div className="flex items-center justify-between">
                    <CardTitle className={`text-lg ${colors.title}`}>{title}</CardTitle>
                    <Badge className={colors.badge}>{todos.length}</Badge>
                </div>
            </CardHeader>
            <CardContent className="p-4 space-y-3">
                {todos.map((todo) => (
                    <TodoCard key={todo.id} todo={todo} onDelete={handleDelete} />
                ))}
            </CardContent>
        </Card>
    );
}