'use client';
import { useUsers } from '@/hooks/useUsers';

export default function UserList() {
    const { data: users, isLoading, isError, error } = useUsers();

    if (isLoading) {
        return (
            <div className="flex justify-center items-center p-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
                <span className="ml-2">Kullanıcılar yükleniyor...</span>
            </div>
        );
    }

    if (isError) {
        return (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
                <strong>Hata:</strong> {error?.message || 'Bir hata oluştu'}
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {users?.map((user) => (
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
    );
}
