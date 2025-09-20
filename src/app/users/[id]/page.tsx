// app/users/[id]/page.tsx
import UserDetail from '@/components/UserDetail';
import { notFound } from 'next/navigation';

interface UserPageProps {
    params: {
        id: string;
    };
}

export default async function UserPage({ params }: UserPageProps) {
    const { id } = await params;
    const userId = parseInt(id);

    if (isNaN(userId)) {
        notFound();
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <UserDetail userId={userId} />
        </div>
    );
}
