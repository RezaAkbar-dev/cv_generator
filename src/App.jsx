import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import GeneralInfo from './components/GeneralInfo'
import Education from './components/Education'
import Experience from './components/Experience'

function App() {
    return (
        <div>
            <h1>CV GENERATOR</h1>
            <GeneralInfo />
            <Education /> 
            <Experience />
        </div>
    )
}

export default App
