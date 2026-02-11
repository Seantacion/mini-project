import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import apiClient from './client'
import type { Menu, ApiResponse } from './types'

export const useMenuList = (params?: { category?: string; available?: boolean }) => {
  return useQuery({
    queryKey: ['menu', params],
    queryFn: async () => {
      const { data } = await apiClient.get<ApiResponse<Menu[]>>('/menu', { params })
      return data.data
    },
  })
}

export const useMenu = (id: string) => {
  return useQuery({
    queryKey: ['menu', id],
    queryFn: async () => {
      const { data } = await apiClient.get<ApiResponse<Menu>>(`/menu/${id}`)
      return data.data
    },
    enabled: !!id,
  })
}

export const useAddMenu = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (newMenu: Omit<Menu, 'id' | 'createdAt' | 'updatedAt'>) => {
      const { data } = await apiClient.post<ApiResponse<Menu>>('/menu', newMenu)
      return data.data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['menu'] })
    },
  })
}

export const useUpdateMenu = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async ({ id, ...updates }: Partial<Menu> & { id: string }) => {
      const { data } = await apiClient.put<ApiResponse<Menu>>(`/menu/${id}`, updates)
      return data.data
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['menu'] })
      queryClient.invalidateQueries({ queryKey: ['menu', variables.id] })
    },
  })
}

export const useDeleteMenu = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (id: string) => {
      await apiClient.delete(`/menu/${id}`)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['menu'] })
    },
  })
}