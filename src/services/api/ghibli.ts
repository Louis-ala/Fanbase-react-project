import type { Film, Person, Location } from '../../types/ghibli.ts'

const API_URL = 'https://ghibliapi.vercel.app'

export function idDepuisUrl(url: string) {
  return url.split('/').pop() ?? ''
}

export async function getFilms(signal?: AbortSignal): Promise<Film[]> {
  const response = await fetch(`${API_URL}/films`, { signal })
  if (!response.ok) {
    throw new Error(`Le serveur a répondu ${response.status}`)
  }
  return response.json()
}

export async function getFilm(id: string, signal?: AbortSignal): Promise<Film | null> {
  const response = await fetch(`${API_URL}/films/${encodeURIComponent(id)}`, { signal })
  if (response.status === 404) {
    return null
  }
  if (!response.ok) {
    throw new Error(`Le serveur a répondu ${response.status}`)
  }
  return response.json()
}

export async function getPeople(signal?: AbortSignal): Promise<Person[]> {
  const response = await fetch(`${API_URL}/people`, { signal })
  if (!response.ok) {
    throw new Error(`Le serveur a répondu ${response.status}`)
  }
  return response.json()
}

export async function getPerson(id: string, signal?: AbortSignal): Promise<Person | null> {
  const response = await fetch(`${API_URL}/people/${encodeURIComponent(id)}`, { signal })
  if (response.status === 404) {
    return null
  }
  if (!response.ok) {
    throw new Error(`Le serveur a répondu ${response.status}`)
  }
  return response.json()
}

export async function getLocations(signal?: AbortSignal): Promise<Location[]> {
  const response = await fetch(`${API_URL}/locations`, { signal })
  if (!response.ok) {
    throw new Error(`Le serveur a répondu ${response.status}`)
  }
  return response.json()
}

export async function getLocation(id: string, signal?: AbortSignal): Promise<Location | null> {
  const response = await fetch(`${API_URL}/locations/${encodeURIComponent(id)}`, { signal })
  if (response.status === 404) {
    return null
  }
  if (!response.ok) {
    throw new Error(`Le serveur a répondu ${response.status}`)
  }
  return response.json()
}
