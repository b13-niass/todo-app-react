export type TodoType = 'personal' | 'work' | 'other';

export interface Todo {
    id: number;
    user_id: number;
    title: string;
    description: string | null;
    type: TodoType;
    due_date: string;
    completed: boolean;
    created_at: string;
    updated_at: string;
    user: {
        id: number;
        name: string;
        email: string;
    };
}

export interface TodoFormData {
    title: string;
    description?: string;
    type: TodoType;
    due_date: string;
    completed: boolean;
}

export interface TodosGrouped {
    work: Todo[];
    personal: Todo[];
    other: Todo[];
}

export interface TodosResponse {
    success: boolean;
    data: TodosGrouped;
}