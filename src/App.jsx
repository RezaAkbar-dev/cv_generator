import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './styles/App.css'
import GeneralInfo from './components/GeneralInfo'
import Education from './components/Education'
import Experience from './components/Experience'
import CVPreview from './components/CVPreview'

function App() {

    const [cvData,setCvData] = useState({
        general:{name:'', email:'', phone:''},
        education:{schoolName:'', titleOfStudy:'', dateStart:'', dateEnd:''},
        experience:{companyName:'', positionTitle:'', mainResponsibilities:'', dateFrom:'', dateUntil:''}
    });

    const [previewMode, setPreviewMode] = useState(false);

    const updateSectionData = (section, field, value) => {
        setCvData((prevData) => ({
            ...prevData,
            [section]:{
                ...prevData[section],
                [field]:value
            }
        }))
    }

    const handlePrint = () => {
        window.print();
    }

    return (
        <div className='app-container'>
            {/* Form Input */}
            <div className='editor-panel'>
                <h2>CV GENERATOR</h2>
                <button onClick={() => setPreviewMode(!previewMode)}>
                    {previewMode ? "Buka Editor": "Pratinjau Penuh"}
                </button>
                <button onClick={handlePrint}>Cetak PDF</button>

                <hr />

                <GeneralInfo data={cvData.general} onUpdate={updateSectionData} />
                <Education data={cvData.education} onUpdate={updateSectionData} />
                <Experience data={cvData.experience} onUpdate={updateSectionData} />
            </div>
            <div className='preview-panel'>
                <CVPreview data={cvData} />
            </div>
        </div>
    )
}

export default App
