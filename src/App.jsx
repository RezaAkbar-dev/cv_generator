import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './styles/App.css'
import GeneralInfo from './components/GeneralInfo'
import Education from './components/Education'
import Experience from './components/Experience'

function App() {

    const handlePrint = () => {
        window.print();
    }

    return (
        <div className='app-container'>
            <header>
                <h1>CV GENERATOR</h1>
                <button onClick={handlePrint} className='print-btn'>Cetak / Simpan PDF</button>
            </header>
            <GeneralInfo />
            <Education /> 
            <Experience />
        </div>
    )
}

export default App
