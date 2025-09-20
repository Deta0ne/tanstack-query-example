// components/UserDetail.tsx
'use client';
import { useUser } from '@/hooks/useUsers';
import { useUserPosts } from '@/hooks/usePosts';

interface UserDetailProps {
    userId: number;
}

export default function UserDetail({ userId }: UserDetailProps) {
    const { data: user, isLoading: userLoading, isError: userError } = useUser(userId);
    const { data: posts, isLoading: postsLoading } = useUserPosts(userId);

    if (userLoading) {
        return <UserDetailSkeleton />;
    }

    if (userError || !user) {
        return (
            <div className="text-center py-8">
                <h2 className="text-2xl font-bold text-gray-700">Kullanıcı Bulunamadı</h2>
                <p className="text-gray-500 mt-2">Aradığınız kullanıcı mevcut değil.</p>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto">
            {/* Kullanıcı Bilgileri */}
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                <h1 className="text-3xl font-bold text-gray-800 mb-4">{user.name}</h1>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <p>
                            <strong>Email:</strong> {user.email}
                        </p>
                        <p>
                            <strong>Telefon:</strong> {user.phone}
                        </p>
                        <p>
                            <strong>Website:</strong>
                            <a
                                href={`https://${user.website}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-blue-500 hover:underline ml-1"
                            >
                                {user.website}
                            </a>
                        </p>
                    </div>
                </div>
            </div>

            {/* Kullanıcının Postları */}
            <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Postlar</h2>

                {postsLoading ? (
                    <div className="space-y-4">
                        {[...Array(3)].map((_, i) => (
                            <div key={i} className="animate-pulse">
                                <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                                <div className="h-3 bg-gray-200 rounded w-full mb-1"></div>
                                <div className="h-3 bg-gray-200 rounded w-2/3"></div>
                            </div>
                        ))}
                    </div>
                ) : posts && posts.length > 0 ? (
                    <div className="space-y-4">
                        {posts.map((post) => (
                            <div key={post.id} className="border-l-4 border-blue-500 pl-4 py-2">
                                <h3 className="font-semibold text-gray-800 capitalize">{post.title}</h3>
                                <p className="text-gray-600 mt-1">{post.body}</p>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="text-gray-500">Bu kullanıcının henüz postu yok.</p>
                )}
            </div>
        </div>
    );
}

// Skeleton Loading Component
function UserDetailSkeleton() {
    return (
        <div className="max-w-4xl mx-auto animate-pulse">
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                <div className="h-8 bg-gray-200 rounded w-1/3 mb-4"></div>
                <div className="space-y-2">
                    <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/3"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/4"></div>
                </div>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6">
                <div className="h-6 bg-gray-200 rounded w-1/4 mb-4"></div>
                <div className="space-y-4">
                    {[...Array(3)].map((_, i) => (
                        <div key={i}>
                            <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                            <div className="h-3 bg-gray-200 rounded w-full mb-1"></div>
                            <div className="h-3 bg-gray-200 rounded w-2/3"></div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
