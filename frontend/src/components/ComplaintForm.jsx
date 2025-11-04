import { useState } from 'react';
import axios from 'axios';
import './Complaintform.css'

function ComplaintForm() {
    const [formData, setFormData] = useState({
        complainantName: '',
        email: '',
        complaintCategory: 'Billing Error',
        description: '',
    });
    const [submissionStatus, setSubmissionStatus] = useState(null);
    const [ticketId, setTicketId] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmissionStatus('Submitting...');
        setTicketId('');

        try {
            const response = await axios.post('http://localhost:5000/api/complaints', formData);

            setTicketId(response.data.complaintId);
            setSubmissionStatus('Success! Your complaint has been filed.');
            setFormData({ complainantName: '', email: '', complaintCategory: 'Billing Error', description: '' });

        } catch (error) {
            console.error('Submission error:', error);
            setSubmissionStatus('Error: Failed to submit the complaint.');
        }
    };

    return (
        <div className='container'>
            <h2>File a New Complaint</h2>

            <form className='complaintForm' onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="complainantName">ComplainantName : </label>
                    <input type="text" name="complainantName" value={formData.complainantName} onChange={handleChange} placeholder="Full Name" required /><br />
                </div>
                <div className="form-group">
                    <label htmlFor="email">Email Address : </label>
                    <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Email" required /><br />
                </div>
                <div className="form-group">
                    <label htmlFor="complaintCategory">ComplaintCategory : </label>
                    <select name="complaintCategory" value={formData.complaintCategory} onChange={handleChange}>
                        <option value="Billing Error">Billing Error</option>
                        <option value="Product Defect">Product Defect</option>
                        <option value="Staff Conduct">Staff Conduct</option>
                    </select><br />
                </div>
                <div className="form-group">
                    <label htmlFor="description">Description : </label>
                <textarea name="description" value={formData.description} onChange={handleChange} placeholder="Detailed Description" required></textarea><br />
                </div>

                <button type="submit">Submit Complaint</button>

                {submissionStatus && <p style={{ color: submissionStatus.includes('Error') ? 'red' : 'green' }}>{submissionStatus}</p>}
                {ticketId && <p>Your **Complaint ID** is: **{ticketId}**</p>}
            </form>
        </div>
    );
}

export default ComplaintForm;