"use server"

// lib/api.ts
export interface User {
    id: number
    name: string
    email: string
    phone: string
    website: string
  }
  
  export interface Post {
    id: number
    userId: number
    title: string
    body: string
  }
  
  // Kullanıcıları getir
  export const fetchUsers = async (): Promise<User[]> => {
    const response = await fetch('https://jsonplaceholder.typicode.com/users')
    if (!response.ok) {
      throw new Error('Kullanıcılar yüklenirken hata oluştu')
    }
    return response.json()
  }
  
  // Tek kullanıcı getir
  export const fetchUser = async (id: number): Promise<User> => {
    const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
    if (!response.ok) {
      throw new Error('Kullanıcı bulunamadı')
    }
    return response.json()
  }
  
  // Kullanıcının postlarını getir
  export const fetchUserPosts = async (userId: number): Promise<Post[]> => {
    const response = await fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`)
    if (!response.ok) {
      throw new Error('Postlar yüklenirken hata oluştu')
    }
    return response.json()
  }

  export const searchUsers = async (searchTerm: string = ''): Promise<User[]> => {
    const url = `https://jsonplaceholder.typicode.com/users?name_like=${searchTerm}`;
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error('Kullanıcı araması başarısız oldu');
    }
    return response.json();
  };
  