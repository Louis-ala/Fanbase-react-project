export type Film = {
  id: string
  title: string
  original_title: string
  image: string
  description: string
  director: string
  producer: string
  release_date: string
  running_time: string
  rt_score: string
  people: string[] // URLs des personnages (parfois juste ".../people/" sans id)
}

export type Person = {
  id: string
  name: string
  gender: string
  age: string
  eye_color: string
  hair_color: string
  films: string[]
}

export type Location = {
  id: string
  name: string
  climate: string
  terrain: string
  surface_water: string
  residents: string[]
  films: string[]
}
