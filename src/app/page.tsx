import UserList from '@/components/UserList';

export default function HomePage() {
    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-4xl font-bold text-gray-800 mb-8 text-center">TanStack Query + Next.js Demo</h1>
            <UserList />
        </div>
    );
}
