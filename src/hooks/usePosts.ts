import { useQuery } from '@tanstack/react-query'
import { fetchUserPosts } from '@/lib/api'

export const useUserPosts = (userId: number) => {
  return useQuery({
    queryKey: ['posts', 'user', userId],
    queryFn: () => fetchUserPosts(userId),
    enabled: !!userId,
  })
}

