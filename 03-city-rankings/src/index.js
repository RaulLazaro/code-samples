import React from 'react'
import ReactDOM from 'react-dom'
import CitiesPage from './Pages/CitiesPage/CitiesPage'
import CityPage from './Pages/CityPage/CityPage'
import { HashRouter, Routes, Route } from 'react-router-dom'
import reportWebVitals from './reportWebVitals'
import { Normalize } from 'styled-normalize'
import GlobalStyles from './GlobalStyles'

// The mock backend lives in `Services/citiesStore.js`, in the page. There is no
// service worker to register or wait for before mounting.
ReactDOM.render(
  <React.StrictMode>
    <Normalize />
    <GlobalStyles />
    <HashRouter>
      <Routes>
        <Route path="/" element={<CitiesPage />} />
        <Route path=":city" element={<CityPage />} />
      </Routes>
    </HashRouter>
  </React.StrictMode>,
  document.getElementById('root')
)

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals()
