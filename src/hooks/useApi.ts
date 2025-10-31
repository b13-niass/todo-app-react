import { useState, useCallback } from 'react';
import { AxiosError, AxiosRequestConfig } from 'axios';
import api, { ApiError } from '@/lib/api';

interface UseApiState<T> {
    data: T | null;
    loading: boolean;
    error: ApiError | null;
}

export function useApi<T = unknown>() {
    const [state, setState] = useState<UseApiState<T>>({
        data: null,
        loading: false,
        error: null,
    });

    const execute = useCallback(
        async (config: AxiosRequestConfig): Promise<T | null> => {
            setState({ data: null, loading: true, error: null });

            try {
                const response = await api(config);
                setState({ data: response.data, loading: false, error: null });
                return response.data;
            } catch (err) {
                const error = err as AxiosError<ApiError>;
                const apiError: ApiError = {
                    message: error.response?.data?.message || 'Une erreur est survenue',
                    errors: error.response?.data?.errors,
                };
                setState({ data: null, loading: false, error: apiError });
                return null;
            }
        },
        []
    );

    return { ...state, execute };
}