import { useState } from "react";

export default function Education(){
    const [formData,setFormData] = useState({
        schoolName:'',
        titleOfStudy:'',
        dateStart:'',
        dateEnd:''
    })

    const [isEditing,setIsEditing] = useState(true)

    function handleChange(e){
        const {name,value} = e.target;
        
        setFormData({
            ...formData,
            [name]:value
        })
    }

    function handleEditing(e){
        e.preventDefault();
        setIsEditing(!isEditing)
    }

    return (
       <div className="education-info-class">
            <h2>Education</h2>
            {isEditing ? (
                <form onSubmit={handleEditing} className="form-group">
                <div>
                    <label>School Name: </label>
                    <input 
                        type="text" 
                        name="schoolName"
                        value={formData.schoolName}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div>
                    <label>Title Of Study: </label>
                    <input 
                        type="text" 
                        name="titleOfStudy"
                        value={formData.titleOfStudy}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div>
                    <label>Date Start Study: </label>
                    <input 
                        type="date" 
                        name="dateStart"
                        value={formData.dateStart}
                        onChange={handleChange}
                        requireddsdsdsds
                    />
                </div>
                <div>
                    <label>Date End Study: </label>
                    <input 
                        type="date" 
                        name="dateEnd"
                        value={formData.dateEnd}
                        onChange={handleChange}
                        min={formData.dateStart}
                        required
                    />
                </div>
                <button type="submit">Submit</button>
            </form>
            ) : (
                <div>
                    <p><strong>School Name: </strong>{formData.schoolName}</p>
                    <p><strong>Title Of Study: </strong>{formData.titleOfStudy}</p>
                    <p><strong>Date Start Study: </strong>{formData.dateStart}</p>
                    <p><strong>Date End Study: </strong>{formData.dateEnd}</p>
                    <button onClick={handleEditing} className="edit-btn">Edit</button>
                </div>
            )}
       </div> 
    )
}