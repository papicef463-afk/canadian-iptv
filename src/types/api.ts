export interface APIResponse<T> {
  success: boolean
  data?: T
  error?: APIError
  timestamp: number
}

export interface APIError {
  code: string
  message: string
  details?: Record<string, any>
}

export interface PaginatedResponse<T> {
  items: T[]
  total: number
  page: number
  pageSize: number
  hasMore: boolean
}

export interface FetchOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE'
  headers?: Record<string, string>
  body?: any
  timeout?: number
  retry?: {
    count: number
    delay: number
  }
}
