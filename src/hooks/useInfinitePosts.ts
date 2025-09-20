import { useInfiniteQuery } from '@tanstack/react-query'

const fetchPosts = async ({ pageParam = 1 }) => {
  const response = await fetch(`https://jsonplaceholder.typicode.com/posts?_page=${pageParam}&_limit=10`)
  return response.json()
}

export const useInfinitePosts = () => {
  return useInfiniteQuery({
    queryKey: ['posts', 'infinite'], // Sorgu anahtarı
    queryFn: fetchPosts, // Veriyi çeken fonksiyon
    getNextPageParam: (lastPage, allPages) => { // Bir sonraki sayfa parametresini hesaplar
      return lastPage.length === 10 ? allPages.length + 1 : undefined
    },
    initialPageParam: 1, // Başlangıç sayfa parametresi
  })
}