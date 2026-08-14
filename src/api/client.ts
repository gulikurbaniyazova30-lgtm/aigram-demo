/**
 * Тонкий клиент API. Сессия живёт в httpOnly-cookie, поэтому запросы идут
 * с credentials: 'include', а токенов в JS нет вовсе.
 */

/**
 * В проде фронт и API стоят за одним доменом (Caddy проксирует /api и /webhooks),
 * поэтому VITE_API_URL там пустой и адреса получаются относительными.
 * В разработке это два разных порта — отсюда значение по умолчанию.
 */
const BASE = import.meta.env.VITE_API_URL ?? 'http://localhost:3000'

export class ApiError extends Error {
  constructor(
    readonly status: number,
    readonly code: string,
    message: string,
    readonly details?: unknown,
  ) {
    super(message)
    this.name = 'ApiError'
  }

  get isUnauthorized() {
    return this.status === 401
  }
}

type RequestOptions = {
  method?: 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE'
  body?: unknown
  query?: Record<string, string | number | boolean | undefined>
}

export async function api<T>(path: string, options: RequestOptions = {}): Promise<T> {
  // Второй аргумент обязателен: при пустом BASE адрес относительный и без базы не разберётся.
  const url = new URL(`${BASE}${path}`, window.location.origin)
  for (const [key, value] of Object.entries(options.query ?? {})) {
    // false — валидное значение фильтра и должно уйти в запрос как «false»,
    // выпадать из query могут только undefined и пустая строка.
    if (value !== undefined && value !== '') url.searchParams.set(key, String(value))
  }

  const response = await fetch(url, {
    method: options.method ?? 'GET',
    credentials: 'include',
    headers: options.body ? { 'content-type': 'application/json' } : undefined,
    body: options.body ? JSON.stringify(options.body) : undefined,
  })

  if (response.status === 204) return undefined as T

  const text = await response.text()
  let payload: unknown = null
  try {
    payload = text ? JSON.parse(text) : null
  } catch {
    payload = null
  }

  if (!response.ok) {
    const error = (payload as { error?: { code: string; message: string; details?: unknown } })
      ?.error
    throw new ApiError(
      response.status,
      error?.code ?? 'unknown',
      error?.message ?? 'Xatolik yuz berdi',
      error?.details,
    )
  }

  // Успешный статус с пустым или битым JSON — это не «данные равны null»:
  // молча вернув null, мы бы подсунули вызывающему коду несуществующий результат.
  if (text && payload === null) {
    throw new ApiError(response.status, 'invalid_response', 'Server javobi buzilgan')
  }

  return payload as T
}

/** Адрес для редиректов, которые обрабатывает сам бекенд (OAuth Instagram). */
export const apiUrl = (path: string) => `${BASE}${path}`
