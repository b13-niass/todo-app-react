import { Todo } from '@/types/todo.types';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle2, Circle, Calendar, User, Pencil, Trash2, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { formatDate } from '@/lib/utils';

interface TodoCardProps {
    todo: Todo;
    onDelete?: (id: number) => void;
}

export function TodoCard({ todo, onDelete }: TodoCardProps) {
    const { user, isAuthenticated } = useAuth();
    const isOwner = user?.id === todo.user_id;

    return (
        <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-4">
                <div className="flex items-start gap-3">
                    <div className="mt-1">
                        {todo.completed ? (
                            <CheckCircle2 className="h-5 w-5 text-green-500" />
                        ) : (
                            <Circle className="h-5 w-5 text-gray-300" />
                        )}
                    </div>

                    <div className="flex-1 min-w-0">
                        <h3
                            className={`font-medium text-sm ${
                                todo.completed ? 'line-through text-muted-foreground' : 'text-foreground'
                            }`}
                        >
                            {todo.title}
                        </h3>

                        <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground">
                            <User className="h-3 w-3" />
                            <span>Par {todo.user.name}</span>
                        </div>

                        {todo.due_date && (
                            <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                                <Calendar className="h-3 w-3" />
                                <span>{formatDate(todo.due_date)}</span>
                            </div>
                        )}
                    </div>

                    <div className="flex items-center gap-1">
                        <Link to={`/todos/${todo.id}`}>
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                                <Eye className="h-4 w-4" />
                            </Button>
                        </Link>

                        {isAuthenticated && isOwner && (
                            <>
                                <Link to={`/todos/${todo.id}/edit`}>
                                    <Button variant="ghost" size="icon" className="h-8 w-8">
                                        <Pencil className="h-4 w-4" />
                                    </Button>
                                </Link>

                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-8 w-8 text-destructive"
                                    onClick={() => onDelete && onDelete(todo.id)}
                                >
                                    <Trash2 className="h-4 w-4" />
                                </Button>
                            </>
                        )}
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}