// In-browser mock backend for the city rankings.
//
// The original demo had an Express + SSE backend. A service worker used to
// reproduce it, but a worker's globals are not durable: the browser may stop
// it at any moment (the dataset disappears), and a blocked or failed
// registration left the table empty. This module keeps the dataset in the
// page, updates it once a second and notifies the subscribers, which is the
// observable behaviour the UI needs without any worker lifecycle.

const DATA_URL = 'data.json'
const UPDATE_INTERVAL = 1000
const MIN_PM = 10
const MAX_PM = 20
const PM_VAR = 1
// Safe upper bound so the random walk never drifts far outside a realistic
// PM2.5 range — the only departure from the original code (which had no cap).
const PM_CEILING = 150

let cities = []
let loaded = null
let timer = null
const listeners = new Set()

const roundNumber = (number) => Number(Math.round(number + 'e2') + 'e-2')

const getRnd = (min, max) => roundNumber(Math.random() * (max - min) + min)

const sortCities = (list, orderBy, order) => {
  const sorted = [...list].sort((a, b) => {
    if (a[orderBy] < b[orderBy]) return -1
    if (a[orderBy] > b[orderBy]) return 1
    if (a.rank > b.rank) return 1
    return -1
  })
  return order === 'desc' ? sorted.reverse() : sorted
}

const filterCities = (list, key, value, type) => {
  switch (type) {
    case 'range':
      return list.filter(
        (city) => city[key] >= value.min && city[key] <= value.max
      )
    case 'includes':
      return list.filter((city) =>
        city[key].toLowerCase().includes(value.toLowerCase())
      )
    default:
      return list.filter((city) => city[key] === value)
  }
}

const rankCities = (list) => {
  const ranked = sortCities(list, 'pm', 'desc')
  return ranked.map((city, index) => ({ ...city, rank: index + 1 }))
}

const sortFilterCities = (list, options) => {
  let filtered = list
  if (options.orderBy && options.order) {
    filtered = sortCities(filtered, options.orderBy, options.order)
  }
  if (options.country && options.country !== 'All') {
    filtered = filterCities(filtered, 'country', options.country)
  }
  if (options.minPop && options.maxPop) {
    filtered = filterCities(
      filtered,
      'pop',
      { min: Number(options.minPop), max: Number(options.maxPop) },
      'range'
    )
  }
  if (options.name) {
    filtered = filterCities(filtered, 'name', options.name, 'includes')
  }
  return sortCities(filtered, options.orderBy, options.order)
}

const paginationCities = (list, page, perPage) => {
  if (perPage < list.length && page && perPage) {
    const initIndex = (page - 1) * perPage
    const endIndex = page * perPage
    return list.slice(initIndex, endIndex)
  }
  return list
}

const tick = () => {
  if (cities.length === 0) return
  cities = rankCities(
    cities.map((city) => ({
      ...city,
      pm: Math.min(
        PM_CEILING,
        Math.max(MIN_PM, roundNumber(city.pm + getRnd(-PM_VAR, PM_VAR)))
      ),
    }))
  )
  listeners.forEach((listener) => listener())
}

const ensureTicker = () => {
  if (timer === null) timer = setInterval(tick, UPDATE_INTERVAL)
}

const stopTicker = () => {
  if (timer !== null) {
    clearInterval(timer)
    timer = null
  }
}

/** Load the dataset once; every caller shares the same promise and array. */
export function loadCities() {
  if (loaded) return loaded
  loaded = fetch(DATA_URL)
    .then((response) => {
      if (!response.ok) {
        throw new Error(`Could not load ${DATA_URL} (${response.status})`)
      }
      return response.json()
    })
    .then((data) => {
      cities = rankCities(
        data.map((city) => ({ ...city, pm: getRnd(MIN_PM, MAX_PM) }))
      )
      return cities
    })
  return loaded
}

/** Subscribe to the one-second updates; returns the unsubscribe function. */
export function subscribe(listener) {
  listeners.add(listener)
  ensureTicker()
  return () => {
    listeners.delete(listener)
    if (listeners.size === 0) stopTicker()
  }
}

/** The current page, filtered and sorted as the catalogue asked. */
export function getSnapshot(options) {
  const filtered = sortFilterCities(cities, options)
  const length = filtered.length
  return {
    length,
    cities: paginationCities(
      filtered,
      Number(options.page),
      Number(options.perPage)
    ),
  }
}

/** One city by name, as the detail page asks for it. */
export function getCitySnapshot(name) {
  return cities.find((city) => city.name === name) ?? null
}
