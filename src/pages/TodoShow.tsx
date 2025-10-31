import { useParams, Link, useNavigate } from 'react-router-dom';
import { useTodo } from '@/hooks/useTodos';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Calendar, User, Pencil, Trash2, Loader2 } from 'lucide-react';
import { formatDate } from '@/lib/utils';
import { useAuth } from '@/context/AuthContext';
import { todoService } from '@/services/todoService';
import { toast } from '@/hooks/useToast';

export function TodoShow() {
    const { id } = useParams<{ id: string }>();
    const { todo, loading, error } = useTodo(Number(id));
    const { user } = useAuth();
    const navigate = useNavigate();

    const handleDelete = async () => {
        if (!confirm('Êtes-vous sûr de vouloir supprimer ce todo ?')) {
            return;
        }

        try {
            await todoService.delete(Number(id));
            toast({
                title: 'Succès',
                description: 'Todo supprimé avec succès',
            });
            navigate('/todos');
        } catch {
            toast({
                variant: 'destructive',
                title: 'Erreur',
                description: 'Impossible de supprimer le todo',
            });
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        );
    }

    if (error || !todo) {
        return (
            <div className="text-center py-16">
                <p className="text-destructive">Todo introuvable</p>
                <Link to="/todos">
                    <Button className="mt-4">Retour à la liste</Button>
                </Link>
            </div>
        );
    }

    const isOwner = user?.id === todo.user_id;
    const typeColors = {
        work: 'bg-blue-100 text-blue-800',
        personal: 'bg-purple-100 text-purple-800',
        other: 'bg-gray-100 text-gray-800',
    };
    const typeLabels = {
        work: 'Travail',
        personal: 'Personnel',
        other: 'Autre',
    };

    return (
        <div className="max-w-3xl mx-auto space-y-6">
            <Link to="/todos">
                <Button variant="ghost" size="sm">
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Retour à la liste
                </Button>
            </Link>

            <Card>
                <CardHeader className="space-y-4">
                    <div className="flex items-start justify-between">
                        <div className="space-y-2 flex-1">
                            <div className="flex items-center gap-2 flex-wrap">
                                <Badge className={typeColors[todo.type]}>{typeLabels[todo.type]}</Badge>
                                <Badge variant={todo.completed ? 'default' : 'secondary'}>
                                    {todo.completed ? '✓ Terminé' : '⏳ En cours'}
                                </Badge>
                            </div>
                            <h1
                                className={`text-2xl font-bold ${
                                    todo.completed ? 'line-through text-muted-foreground' : ''
                                }`}
                            >
                                {todo.title}
                            </h1>
                        </div>

                        {isOwner && (
                            <div className="flex items-center gap-2">
                                <Link to={`/todos/${todo.id}/edit`}>
                                    <Button variant="outline" size="sm">
                                        <Pencil className="h-4 w-4 mr-2" />
                                        Modifier
                                    </Button>
                                </Link>
                                <Button variant="destructive" size="sm" onClick={handleDelete}>
                                    <Trash2 className="h-4 w-4" />
                                </Button>
                            </div>
                        )}
                    </div>
                </CardHeader>

                <CardContent className="space-y-6">
                    <div>
                        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-2">
                            Description
                        </h3>
                        <p className="text-lg leading-relaxed">
                            {todo.description || 'Aucune description fournie.'}
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t">
                        <div className="flex items-start gap-3">
                            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                                <Calendar className="h-6 w-6 text-blue-600" />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-muted-foreground">Date limite</p>
                                <p className="text-lg font-semibold">{formatDate(todo.due_date)}</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-3">
                            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                                <User className="h-6 w-6 text-purple-600" />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-muted-foreground">Créé par</p>
                                <p className="text-lg font-semibold">{todo.user.name}</p>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}