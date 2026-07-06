import { useState } from 'react'

export default function GeneralInfo({data, onUpdate}){

    function handleChange (e) {
        const {name,value} = e.target;
        onUpdate('general', name, value);
    }

        return (
            <div className='form-section'>
                <h3>General Information</h3>
                    <div className='form-group'>
                        <label>Name: </label>
                        <input 
                        type="text"
                        name='name'
                        value={data.name}
                        onChange={handleChange}
                        />
                    </div>
                    <div className='form-group'>
                        <label>Email: </label>
                        <input 
                        type="text"
                        name='email'
                        value={data.email}
                        onChange={handleChange}
                        />
                    </div>
                    <div className='form-group'>
                        <label>Phone: </label>
                        <input 
                        type="tel"
                        name='phone'
                        value={data.phone}
                        onChange={handleChange}
                        />
                    </div>
            </div>
        );
}