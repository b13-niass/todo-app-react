import { useState, useEffect } from 'react';
import { todoService } from '@/services/todoService';
import { TodosGrouped, Todo } from '@/types/todo.types';

export function useTodos() {
    const [todos, setTodos] = useState<TodosGrouped | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchTodos = async () => {
        try {
            setLoading(true);
            const response = await todoService.getAll();
            setTodos(response.data);
            setError(null);
        } catch (err) {
            const error = err as Error;
            setError(error.message || 'Erreur lors du chargement des todos');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTodos();
    }, []);

    return {
        todos,
        loading,
        error,
        refetch: fetchTodos,
    };
}

export function useTodo(id: number) {
    const [todo, setTodo] = useState<Todo | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchTodo = async () => {
            try {
                setLoading(true);
                const data = await todoService.getById(id);
                setTodo(data);
                setError(null);
            } catch (err) {
                const error = err as Error;
                setError(error.message || 'Erreur lors du chargement du todo');
            } finally {
                setLoading(false);
            }
        };

        fetchTodo();
    }, [id]);

    return { todo, loading, error };
}