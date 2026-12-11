import { Observable } from 'rxjs'
import { getCitySnapshot, loadCities, subscribe } from './citiesStore'

export default class CityService {
  constructor() {
    this.city$ = new Observable((subscriber) => {
      this.subscriber = subscriber
    })
  }

  getObservableCity() {
    return this.city$
  }

  getCity(city) {
    this.close()
    this.name = city

    loadCities()
      .then(() => {
        this.emit()
        this.unsubscribe = subscribe(() => this.emit())
      })
      .catch((error) => {
        console.error('Could not load the cities dataset', error)
      })
  }

  emit() {
    const city = getCitySnapshot(this.name)
    if (city && this.subscriber) this.subscriber.next(city)
  }

  close() {
    if (this.unsubscribe) this.unsubscribe()
    this.unsubscribe = null
  }
}
