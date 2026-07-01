import { useState } from "react";

export default function Experience(){
    const [formData,setFormData] = useState({
        companyName:'',
        positionTitle:'',
        mainResponsibilities:'',
        dateFrom:'',
        dateUntil:''
    });

    const [isEditing,setIsEditing] = useState(true)

    function handleChange(e){
        const {name,value} = e.target;

        setFormData({
            ...formData,
            [name]:value
        })
    }

    function handleEditing(e) {
        e.preventDefault();
        setIsEditing(!isEditing);
    }

    return (
        <div className="experience-info-class">
            <h2>Experience</h2>
            {isEditing ? (
                <form onSubmit={handleEditing} className="form-group">
                    <div>
                        <label>Company Name: </label>
                        <input 
                            type="text"
                            name="companyName" 
                            value={formData.companyName}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div>
                        <label>Position Title: </label>
                        <input 
                            type="text"
                            name="positionTitle" 
                            value={formData.positionTitle}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div>
                        <label>Main Responbilities: </label>
                        <textarea name="mainResponsibilities" rows='4' cols='20' placeholder="Tulis Main Respobilities" value={formData.mainResponsibilities} onChange={handleChange}></textarea>
                    </div>
                    <div>
                        <label>Date From: </label>
                        <input 
                            type="date"
                            name="dateFrom" 
                            value={formData.dateFrom}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div>
                        <label>Date Until: </label>
                        <input 
                            type="date"
                            name="dateUntil" 
                            value={formData.dateUntil}
                            onChange={handleChange}
                            min={formData.dateFrom}
                            required
                        />
                    </div>
                    <button onSubmit={handleEditing}>Submit</button>
                </form>
            ) : (
                <div>
                <p><strong>Company Name: </strong>{formData.companyName}</p>
                <p><strong>Position Title: </strong>{formData.positionTitle}</p>
                <p><strong>Main Responbilities: </strong>{formData.mainResponsibilities}</p>
                <p><strong>Date From: </strong>{formData.dateFrom}</p>
                <p><strong>Date Untill: </strong>{formData.dateUntil}</p>
                <button onClick={handleEditing} className="edit-btn">Edit</button>
                </div>
            ) }
        </div>
    )
}