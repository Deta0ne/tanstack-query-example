import { QueryClient } from '@tanstack/react-query'
import { cache } from 'react';

const queryClient = () => {
    return new QueryClient({
        defaultOptions: {
            queries: {
                staleTime: 60 * 1000,
                gcTime: 10 * 60 * 1000,
                retry: 3,
                retryDelay: attemptIndex => Math.min(1000 * 2 ** attemptIndex, 30000),
                refetchOnWindowFocus: process.env.NODE_ENV === 'development',
            },
        },
    })
};

const getQueryClient = cache(queryClient);

export default getQueryClient;