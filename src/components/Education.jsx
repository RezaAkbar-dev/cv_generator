import { useState } from "react";

export default function Education({data, onUpdate}){

    function handleChange(e){
        const {name,value} = e.target;
        onUpdate('education', name, value);
    }

    return (
       <div className="education-info-class">
            <h3>Education</h3>
                <div className="form-group">
                    <label>School Name: </label>
                    <input 
                        type="text" 
                        name="schoolName"
                        value={data.schoolName}
                        onChange={handleChange}
                    />
                </div>
                <div className="form-group">
                    <label>Title Of Study: </label>
                    <input 
                        type="text" 
                        name="titleOfStudy"
                        value={data.titleOfStudy}
                        onChange={handleChange}
                    />
                </div>
                <div className="form-group">
                    <label>Date Start Study: </label>
                    <input 
                        type="date" 
                        name="dateStart"
                        value={data.dateStart}
                        onChange={handleChange}
                    />
                </div>
                <div className="form-group">
                    <label>Date End Study: </label>
                    <input 
                        type="date" 
                        name="dateEnd"
                        value={data.dateEnd}
                        onChange={handleChange}
                        min={data.dateStart}
                    />
                </div>
       </div> 
    )
}