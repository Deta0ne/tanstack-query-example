import UserList from '@/components/user-results';
import SearchInput from '@/components/search-input';
import { dehydrate, HydrationBoundary } from '@tanstack/react-query';
import getQueryClient from '@/lib/queryClient';
import { searchUsers } from '@/lib/api';

export default async function SearchPage({
    searchParams,
}: {
    searchParams: { [key: string]: string | string[] | undefined };
}) {
    const searchParamsData = await searchParams;
    const queryClient = getQueryClient();

    const query = typeof searchParamsData.q === 'string' ? searchParamsData.q : '';

    if (query) {
        await queryClient.prefetchQuery({
            queryKey: ['users', 'search', query],
            queryFn: () => searchUsers(query),
        });
    }

    const dehydratedState = dehydrate(queryClient);

    return (
        <HydrationBoundary state={dehydratedState}>
            <div className="container mx-auto px-4 py-8">
                <SearchInput />
                <h1 className="text-4xl font-bold text-gray-800 mb-8 text-center">Arama Sonuçları</h1>
                <UserList />
            </div>
        </HydrationBoundary>
    );
}
