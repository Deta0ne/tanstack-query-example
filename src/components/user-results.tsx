'use client';

import { useSearchParams } from 'next/navigation';
import { useSearchUsers } from '@/hooks/useUsers';

export default function UserList() {
    const searchParams = useSearchParams();
    const searchTerm = searchParams.get('name') || ''; // URL'deki 'name' parametresini al

    // Arama terimine göre kullanıcıları çekmek için useSearchUsers hook'unu kullan
    const { data: users, isLoading, isError, error } = useSearchUsers(searchTerm);

    if (isLoading) return <p>Kullanıcılar aranıyor...</p>;
    if (isError) return <p>Arama hatası: {error?.message}</p>;
    if (!users || users.length === 0) return <p>Hiç kullanıcı bulunamadı.</p>;

    return (
        <div>
            <h2>Arama Sonuçları</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {users.map((user) => (
                    <div key={user.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
                        <h3 className="text-lg font-semibold text-gray-800">{user.name}</h3>
                        <p className="text-gray-600">{user.email}</p>
                        <p className="text-gray-500 text-sm">{user.phone}</p>
                        <a
                            href={`/users/${user.id}`}
                            className="inline-block mt-3 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
                        >
                            Detayları Gör
                        </a>
                    </div>
                ))}
            </div>
        </div>
    );
}
