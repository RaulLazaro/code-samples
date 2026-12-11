import { Observable } from 'rxjs'
import { getSnapshot, loadCities, subscribe } from './citiesStore'

export default class CitiesService {
  constructor() {
    this.cities$ = new Observable((subscriber) => {
      this.subscriber = subscriber
    })
  }

  getObservableCities() {
    return this.cities$
  }

  getCities(options) {
    this.close()
    this.options = options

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
    if (this.subscriber) this.subscriber.next(getSnapshot(this.options))
  }

  close() {
    if (this.unsubscribe) this.unsubscribe()
    this.unsubscribe = null
  }
}
