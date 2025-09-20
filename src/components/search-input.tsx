'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { FormEvent, useEffect, useState } from 'react';

export default function SearchInput() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [query, setQuery] = useState(searchParams.get('name') || '');

    useEffect(() => {
        setQuery(searchParams.get('name') || '');
    }, [searchParams]);

    const handleSearch = (e: FormEvent) => {
        e.preventDefault();
        router.push(`/search?type=users&name=${query}`);
    };

    return (
        <form onSubmit={handleSearch}>
            <div className="relative">
                <input
                    type="text"
                    placeholder="Kullanıcı adı ara..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-background border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring"
                />
            </div>
        </form>
    );
}
