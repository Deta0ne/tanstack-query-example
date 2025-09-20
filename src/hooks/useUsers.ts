// hooks/useUsers.ts
import { useQuery } from '@tanstack/react-query'
import { fetchUsers, fetchUser, User, searchUsers } from '@/lib/api'

export const useUsers = () => {
  return useQuery({
    queryKey: ['users'],
    queryFn: fetchUsers,
    staleTime: 5 * 60 * 1000, // İstenirse query client override edilebilir
    select: (data: User[]) => {
      // Veriyi transform edebiliriz
      return data.map(user => ({
        ...user,
        displayName: `${user.name} (${user.email})`,
      }))
    },
  })
}

export const useUser = (id: number) => {
  return useQuery({
    queryKey: ['users', id],
    queryFn: () => fetchUser(id),
    enabled: !!id, // id varsa sorguyu çalıştır
    retry: (failureCount, error) => {
      // 404 hatası için retry yapma
      if (error instanceof Error  && error.message === "Kullanıcı bulunamadı") {
        return false
      }
      return failureCount < 3
    },
  })
}

export const useSearchUsers = (searchTerm: string = '') => {
    return useQuery({
      queryKey: ['name', 'search', searchTerm], // Arama terimine göre benzersiz anahtar
      queryFn: () => searchUsers(searchTerm), // searchUsers API fonksiyonunu kullan
      enabled: searchTerm.length > 0, // Sadece arama terimi varsa sorguyu çalıştır
      staleTime: 60 * 1000, // 1 dakika stale time
    });
  };
  