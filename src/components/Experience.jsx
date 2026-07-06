import { useState } from "react";

export default function Experience({data, onUpdate}){

    function handleChange(e){
        const {name,value} = e.target;

        onUpdate('experience', name, value)
    }

    return (
        <div className="form-section">
            <h3>Experience</h3>
                <div className="form-group">
                    <label>Company Name: </label>
                    <input 
                        type="text"
                        name="companyName" 
                        value={data.companyName}
                        onChange={handleChange}
                    />
                </div>
                <div className="form-group">
                    <label>Position Title: </label>
                    <input 
                        type="text"
                        name="positionTitle" 
                        value={data.positionTitle}
                        onChange={handleChange}
                    />
                </div>
                <div className="form-group">
                    <label>Main Responbilities: </label>
                    <textarea name="mainResponsibilities" rows='4' cols='20' placeholder="Tulis Main Respobilities" value={data.mainResponsibilities} onChange={handleChange}></textarea>
                </div>
                <div className="form-group">
                    <label>Date From: </label>
                    <input 
                        type="date"
                        name="dateFrom" 
                        value={data.dateFrom}
                        onChange={handleChange}
                    />
                </div>
                <div className="form-group">
                    <label>Date Until: </label>
                    <input 
                        type="date"
                        name="dateUntil" 
                        value={data.dateUntil}
                        onChange={handleChange}
                        min={data.dateFrom}
                    />
                </div>
        </div>
    )
}