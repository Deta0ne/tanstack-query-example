# TanStack Query Öğrenme Projesi

Bu proje, **TanStack Query** (React Query) kütüphanesinin farklı kullanım senaryolarını öğretmek amacıyla oluşturulmuş kapsamlı bir Next.js uygulamasıdır. Proje, gerçek dünya senaryolarında TanStack Query'nin nasıl kullanılacağını pratik örneklerle göstermektedir.

## 🚀 Özellikler

### TanStack Query Kullanım Senaryoları

-   **Temel Veri Çekme**: `useQuery` hook'u ile kullanıcı listesi
-   **Koşullu Sorgular**: `enabled` parametresi ile dinamik sorgu çalıştırma
-   **Veri Dönüştürme**: `select` fonksiyonu ile veri manipülasyonu
-   **Hata Yönetimi**: Özel retry stratejileri ve hata yakalama
-   **Arama Fonksiyonalitesi**: Dinamik arama sorguları
-   **Sonsuz Scroll**: `useInfiniteQuery` ile sayfalama
-   **Kullanıcı Detayları**: Parametreli sorgular ve cache yönetimi

### Sayfalar ve Özellikler

-   **Ana Sayfa** (`/`): Kullanıcı listesi ve temel TanStack Query kullanımı
-   **Arama Sayfası** (`/search`): Dinamik arama ve filtreleme
-   **Sonsuz Scroll** (`/infinite`): Sayfalama ve sonsuz yükleme
-   **Kullanıcı Detayları** (`/users/[id]`): Parametreli sorgular ve ilişkili veriler

## 🛠️ Teknolojiler

-   **Next.js 15** - React framework
-   **TanStack Query v5** - Veri yönetimi ve cache
-   **TypeScript** - Tip güvenliği
-   **Tailwind CSS** - Styling
-   **JSONPlaceholder API** - Test verisi

## 📦 Kurulum

Projeyi klonlayın ve bağımlılıkları yükleyin:

```bash
npm install
# veya
yarn install
# veya
pnpm install
```

## 🚀 Çalıştırma

Geliştirme sunucusunu başlatın:

```bash
npm run dev
# veya
yarn dev
# veya
pnpm dev
```

Tarayıcınızda [http://localhost:3000](http://localhost:3000) adresini açın.

## 📚 TanStack Query Öğrenme İçeriği

### 1. Temel Kullanım (`useQuery`)

```typescript
// hooks/useUsers.ts
export const useUsers = () => {
    return useQuery({
        queryKey: ['users'],
        queryFn: fetchUsers,
        staleTime: 5 * 60 * 1000, // 5 dakika cache
        select: (data) => {
            // Veriyi dönüştür
            return data.map((user) => ({
                ...user,
                displayName: `${user.name} (${user.email})`,
            }));
        },
    });
};
```

### 2. Koşullu Sorgular

```typescript
export const useUser = (id: number) => {
    return useQuery({
        queryKey: ['users', id],
        queryFn: () => fetchUser(id),
        enabled: !!id, // Sadece id varsa çalıştır
        retry: (failureCount, error) => {
            // Özel retry stratejisi
            if (error?.message === 'Kullanıcı bulunamadı') {
                return false;
            }
            return failureCount < 3;
        },
    });
};
```

### 3. Arama Fonksiyonalitesi

```typescript
export const useSearchUsers = (searchTerm: string = '') => {
    return useQuery({
        queryKey: ['users', 'search', searchTerm],
        queryFn: () => searchUsers(searchTerm),
        enabled: searchTerm.length > 0, // Sadece arama terimi varsa
        staleTime: 60 * 1000, // 1 dakika cache
    });
};
```

### 4. Sonsuz Scroll (`useInfiniteQuery`)

```typescript
export const useInfinitePosts = () => {
    return useInfiniteQuery({
        queryKey: ['posts', 'infinite'],
        queryFn: fetchPosts,
        getNextPageParam: (lastPage, allPages) => {
            return lastPage.length === 10 ? allPages.length + 1 : undefined;
        },
        initialPageParam: 1,
    });
};
```

## 🎯 Öğrenme Hedefleri

Bu proje ile şunları öğreneceksiniz:

1. **TanStack Query Temelleri**

    - Query key'lerin doğru kullanımı
    - Cache yönetimi ve stale time
    - Loading ve error state'leri

2. **Gelişmiş Özellikler**

    - Veri dönüştürme (select)
    - Koşullu sorgular (enabled)
    - Özel retry stratejileri
    - Query invalidation

3. **Pratik Senaryolar**

    - Arama ve filtreleme
    - Sayfalama ve sonsuz scroll
    - Parametreli sorgular
    - İlişkili veri yönetimi

4. **Performans Optimizasyonu**
    - Cache stratejileri
    - Background refetching
    - Prefetching teknikleri

## 📁 Proje Yapısı

```
src/
├── app/                    # Next.js App Router sayfaları
│   ├── page.tsx           # Ana sayfa
│   ├── search/            # Arama sayfası
│   ├── infinite/          # Sonsuz scroll sayfası
│   └── users/[id]/        # Kullanıcı detay sayfası
├── components/            # React bileşenleri
│   ├── UserList.tsx       # Kullanıcı listesi
│   ├── UserDetail.tsx     # Kullanıcı detayları
│   ├── InfinitePosts.tsx  # Sonsuz scroll bileşeni
│   └── search-input.tsx   # Arama input'u
├── hooks/                 # TanStack Query hook'ları
│   ├── useUsers.ts        # Kullanıcı sorguları
│   ├── usePosts.ts        # Post sorguları
│   └── useInfinitePosts.ts # Sonsuz scroll hook'u
├── lib/                   # API fonksiyonları
│   └── api.ts             # API çağrıları
└── provider/              # Query provider
    └── QueryProviders.tsx # TanStack Query provider
```

## 🔧 Geliştirme

### TanStack Query DevTools

Proje, geliştirme sırasında TanStack Query DevTools'u içerir. Bu araç ile:

-   Query cache'ini inceleyebilirsiniz
-   Query state'lerini görebilirsiniz
-   Cache invalidation işlemlerini test edebilirsiniz

### API Endpoints

Proje, test verisi için [JSONPlaceholder](https://jsonplaceholder.typicode.com/) API'sini kullanır:

-   `/users` - Kullanıcı listesi
-   `/users/{id}` - Tek kullanıcı
-   `/posts` - Post listesi
-   `/posts?userId={id}` - Kullanıcının postları

## 📖 Ek Kaynaklar

-   [TanStack Query Dokümantasyonu](https://tanstack.com/query/latest)
-   [Next.js Dokümantasyonu](https://nextjs.org/docs)
-   [React Query Best Practices](https://tkdodo.eu/blog/practical-react-query)

## 🤝 Katkıda Bulunma

Bu proje eğitim amaçlıdır. Önerileriniz ve iyileştirmeleriniz için issue açabilirsiniz.
