import { dehydrate, HydrationBoundary } from '@tanstack/react-query';
import getQueryClient from '@/lib/queryClient'; // Daha önceki cache'lenmiş QueryClient fonksiyonumuz
import { fetchUsers } from '@/lib/api'; // Tüm kullanıcıları çeken API fonksiyonumuz
import UserListClient from '@/components/UserList'; // Kullanıcıları listeleyecek İstemci Bileşenimiz
import SearchInput from '@/components/search-input';
import { Suspense } from 'react';

export default async function UsersPage() {
    const queryClient = getQueryClient(); // Sunucu için tek QueryClient örneğini al

    // Veriyi sunucuda önceden çek (prefetch)
    await queryClient.prefetchQuery({
        queryKey: ['users'], // useUsers hook'u ile AYNI queryKey olmalı!
        queryFn: fetchUsers,
    });

    // QueryClient'teki önbelleği istemciye aktarılmak üzere hazırla
    const dehydratedState = dehydrate(queryClient);

    return (
        <HydrationBoundary state={dehydratedState}>
            <h1>Kullanıcılar</h1>
            <Suspense fallback={<div>Arama bileşenleri yükleniyor...</div>}>
                <UserListClient />
                <SearchInput />
            </Suspense>
        </HydrationBoundary>
    );
}
