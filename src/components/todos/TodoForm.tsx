import { useForm } from 'react-hook-form';
import { TodoFormData, TodoType } from '@/types/todo.types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';

interface TodoFormProps {
    initialData?: Partial<TodoFormData>;
    onSubmit: (data: TodoFormData) => Promise<void>;
    isLoading?: boolean;
    submitLabel?: string;
}

export function TodoForm({
                             initialData,
                             onSubmit,
                             isLoading = false,
                             submitLabel = 'Créer',
                         }: TodoFormProps) {
    const {
        register,
        handleSubmit,
        setValue,
        watch,
        formState: { errors },
    } = useForm<TodoFormData>({
        defaultValues: {
            title: initialData?.title || '',
            description: initialData?.description || '',
            type: initialData?.type || 'other',
            due_date: initialData?.due_date || '',
            completed: initialData?.completed || false,
        },
    });

    const type = watch('type');
    const completed = watch('completed');

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-2">
                <Label htmlFor="type">Catégorie</Label>
                <Select value={type} onValueChange={(value) => setValue('type', value as TodoType)}>
                    <SelectTrigger>
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="personal">📌 Personnel</SelectItem>
                        <SelectItem value="work">💼 Travail</SelectItem>
                        <SelectItem value="other">📋 Autre</SelectItem>
                    </SelectContent>
                </Select>
            </div>

            <div className="space-y-2">
                <Label htmlFor="title">Titre *</Label>
                <Input
                    id="title"
                    placeholder="Qu'est-ce qui doit être fait ?"
                    {...register('title', { required: 'Le titre est requis' })}
                />
                {errors.title && <p className="text-sm text-destructive">{errors.title.message}</p>}
            </div>

            <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                    id="description"
                    placeholder="Ajoutez plus de détails sur cette tâche..."
                    rows={4}
                    {...register('description')}
                />
            </div>

            <div className="space-y-2">
                <Label htmlFor="due_date">Date limite *</Label>
                <Input
                    id="due_date"
                    type="date"
                    {...register('due_date', { required: 'La date limite est requise' })}
                />
                {errors.due_date && <p className="text-sm text-destructive">{errors.due_date.message}</p>}
            </div>

            <div className="flex items-center space-x-2">
                <Checkbox
                    id="completed"
                    checked={completed}
                    onCheckedChange={(checked) => setValue('completed', checked as boolean)}
                />
                <Label htmlFor="completed" className="font-normal cursor-pointer">
                    Marquer comme terminé
                </Label>
            </div>

            <div className="flex justify-end gap-4 pt-4 border-t">
                <Button type="button" variant="outline" onClick={() => window.history.back()}>
                    Annuler
                </Button>
                <Button type="submit" disabled={isLoading}>
                    {isLoading ? 'Chargement...' : submitLabel}
                </Button>
            </div>
        </form>
    );
}