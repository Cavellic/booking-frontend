import React, { useState } from 'react'
import Swal from 'sweetalert2'
import './Booking.css'

const Booking = () => {
    const baseUrl = 'https://booking.burrayhr.com'
    const [form, setForm] = useState({
        full_name: '',
        email: '',
        phone_number: '',
        location: '',
        mode: 'Physical',
    })
    const [consent, setConsent] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target
        setForm({ ...form, [name]: value })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (!consent) {
            setError('You must give consent to proceed.');
            return;
        }
        setError('');
        setLoading(true);
        try {
            const response = await fetch(baseUrl + '/api/booking/', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(form),
            })
            if (!response.ok) {
                throw new Error('Network response was not ok')
            }
            Swal.fire({
                icon: 'success',
                title: 'Registration Submitted',
                text: 'Your registration has been received!'
            })
            setForm({
                full_name: '',
                email: '',
                phone_number: '',
                location: '',
                mode: 'Physical',
            })
        } catch (error) {
            Swal.fire({
                icon: 'error',
                title: 'Submission Failed',
                text: 'There was an error submitting your registration. Please try again.'
            })
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="registration-bg">
            <div className="registration-card">
                <img src="https://burrayhr.com/burray.png" alt="Logo" className="registration-logo" />
                <h4 className="registration-title">HR Developmental Program</h4>
                <h2 className="registration-title">Registration Form</h2>
                <form onSubmit={handleSubmit}>
                    <div className="registration-field">
                        <label>Full Name</label>
                        <input
                            type="text"
                            name="full_name"
                            value={form.full_name}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="registration-field">
                        <label>Email</label>
                        <input
                            type="email"
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="registration-field">
                        <label>Phone Number</label>
                        <input
                            type="tel"
                            name="phone_number"
                            value={form.phone_number}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="registration-field">
                        <label>Location</label>
                        <input
                            type="text"
                            name="location"
                            value={form.location}
                            onChange={handleChange}
                            placeholder='Harare, Bulawayo, Mutare .....'
                            required
                        />
                    </div>
                    <div className="registration-field">
                        <label>Mode (Physical or Online)</label>
                        <select
                            name="mode"
                            value={form.mode}
                            onChange={handleChange}
                        >
                            <option value="Physical">Physical</option>
                            <option value="Online">Online</option>
                            
                        </select>
                    </div>
                    <div className="">
                        <input
                            type="checkbox"
                            id="consent"
                            checked={consent}
                            onChange={e => setConsent(e.target.checked)}
                        />
                        <label htmlFor="consent" style={{ display: 'inline', marginLeft: '8px' }}>
                            I hereby give consent to Burray HR Consultancy to the above details to register me on their training platform.
                        </label>
                    </div>
                    {error && (
                        <div style={{ color: 'red', marginBottom: '10px', textAlign: 'left' }}>{error}</div>
                    )}
                    <button type="submit" className="registration-btn" disabled={loading}>
                        {loading ? 'Submitting...' : 'Register'}
                    </button>
                </form>
            </div>
        </div>
    )
}

export default Booking
