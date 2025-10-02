import React, { useState } from 'react'
import './Form.css'

const form = () => {

    const [form, setForm] = useState({ email: '', password: '' })
    const [error, setError] = useState('')

    function handleChange(e) {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    function handleSubmit(e) {
        e.preventDefault();

        if (!form.email) {
            setError('Email cannot be empty!')
        }
        else if (!form.email.includes('@')) {
            setError('Enter valid email!')
        }
        else if (form.password.length > 8) {
            setError('Password must be at least 8 characters!')
        }
        else {
            setError('Form Submit!')
        }
    }
    return (
        <div className='form' onSubmit={handleSubmit}>
            <form>
                <h1>Form</h1>
                <div className="inputs">
                    <h2>Email</h2>
                    <input type="text" placeholder='Enter email' required name='email' value={form.email} onChange={handleChange} />
                    <h2>Password</h2>
                    <input type="password" placeholder='Enter password' required name='password' value={form.password} onChange={handleChange} />
                </div>
                <button type='submit'>Submit</button>
                <p>{error}</p>
            </form>
        </div>
    )
}

export default form
