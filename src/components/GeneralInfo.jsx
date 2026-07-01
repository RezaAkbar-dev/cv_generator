import { useState } from 'react'

export default function GeneralInfo(){
    const [formData,setFormData] = useState({
        name:'',
        email:'',
        phone:''
    })

    const [isEditing,setIsEditing] = useState(true);

    function handleChange(e){
        const {name,value} = e.target;

        setFormData({
            ...formData,
            [name]:value
        });
    }

    function handleEditing(e){
        e.preventDefault();
        setIsEditing(!isEditing);
    }
        return (
            <div className='general-info-class'>
                <h2>General Information</h2>
                {isEditing ? (
                <form onSubmit={handleEditing} className='form-group'>
                    <div>
                        <label>Name: </label>
                        <input 
                        type="text"
                        name='name'
                        value={formData.name}
                        onChange={handleChange}
                        required
                        />
                    </div>
                    <div>
                        <label>Email: </label>
                        <input 
                        type="text"
                        name='email'
                        value={formData.email}
                        onChange={handleChange}
                        required 
                        />
                    </div>
                    <div>
                        <label>Phone: </label>
                        <input 
                        type="tel"
                        name='phone'
                        value={formData.phone}
                        onChange={handleChange}
                        required 
                        />
                    </div>
                    <button type="submit">Submit</button>
                </form> 
                ): (
                    <div>
                        <p><strong>Name: </strong>{formData.name}</p>
                        <p><strong>Email: </strong>{formData.email}</p>
                        <p><strong>Phone: </strong>{formData.phone}</p>
                        <button onClick={handleEditing} className='edit-btn'>Edit</button>
                    </div>
                )
                }
            </div>
        );
}