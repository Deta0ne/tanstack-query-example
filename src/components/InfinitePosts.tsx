'use client';

import { useInfinitePosts } from '@/hooks/useInfinitePosts';
import { Fragment } from 'react';
import { Post } from '@/lib/api';

export default function InfinitePostList() {
    const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading, isError, error } = useInfinitePosts();

    if (isLoading) return <p>Gönderiler yükleniyor...</p>;
    if (isError) return <p>Hata oluştu: {error?.message}</p>;

    return (
        <div>
            <h1>Sonsuz Gönderi Listesi</h1>
            {data?.pages.map((page, i) => (
                <Fragment key={i}>
                    {page.map((post: Post) => (
                        <div key={post.id} style={{ border: '1px solid #ccc', margin: '10px', padding: '10px' }}>
                            <h3>{post.title}</h3>
                            <p>{post.body}</p>
                        </div>
                    ))}
                </Fragment>
            ))}

            <button onClick={() => fetchNextPage()} disabled={!hasNextPage || isFetchingNextPage}>
                {isFetchingNextPage
                    ? 'Daha Fazlası Yükleniyor...'
                    : hasNextPage
                    ? 'Daha Fazla Gönderi Yükle'
                    : 'Tüm Gönderiler Yüklendi'}
            </button>
        </div>
    );
}
