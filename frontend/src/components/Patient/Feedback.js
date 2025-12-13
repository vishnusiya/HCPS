import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import axiosInstance from '../../api/axios';
import { useNavigate } from 'react-router-dom';

const Feedback = () => {
    const { register, handleSubmit, formState: { errors } } = useForm();
    const [doctors, setDoctors] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchDoctors = async () => {
            try {
                // Ideally, you would fetch only doctors the patient has seen.
                // For simplicity, we fetch all doctors here.
                const response = await axiosInstance.get('doctors/');
                setDoctors(response.data);
            } catch (error) {
                console.error('Failed to fetch doctors', error);
            }
        };
        fetchDoctors();
    }, []);

    const onSubmit = async (data) => {
        try {
            await axiosInstance.post('feedback/', data);
            navigate('/patient');
        } catch (error) {
            console.error('Failed to submit feedback', error);
        }
    };

    return (
        <div className="container mt-5">
            <h2>Give Feedback</h2>
            <form onSubmit={handleSubmit(onSubmit)}>
                <div className="mb-3">
                    <label className="form-label">Doctor</label>
                    <select className={`form-select ${errors.doctor ? 'is-invalid' : ''}`} {...register('doctor', { required: 'Please select a doctor' })}>
                        <option value="">Select a Doctor</option>
                        {doctors.map(doctor => (
                            <option key={doctor.id} value={doctor.id}>
                                Dr. {doctor.user.first_name} {doctor.user.last_name}
                            </option>
                        ))}
                    </select>
                    {errors.doctor && <div className="invalid-feedback">{errors.doctor.message}</div>}
                </div>
                <div className="mb-3">
                    <label className="form-label">Rating</label>
                    <select className={`form-select ${errors.rating ? 'is-invalid' : ''}`} {...register('rating', { required: 'Please provide a rating' })}>
                        <option value="">Select a Rating</option>
                        <option value="1">1 - Poor</option>
                        <option value="2">2 - Fair</option>
                        <option value="3">3 - Good</option>
                        <option value="4">4 - Very Good</option>
                        <option value="5">5 - Excellent</option>
                    </select>
                    {errors.rating && <div className="invalid-feedback">{errors.rating.message}</div>}
                </div>
                <div className="mb-3">
                    <label className="form-label">Comment</label>
                    <textarea
                        className={`form-control ${errors.comment ? 'is-invalid' : ''}`}
                        {...register('comment', { required: 'Please provide a comment' })}
                    />
                    {errors.comment && <div className="invalid-feedback">{errors.comment.message}</div>}
                </div>
                <button type="submit" className="btn btn-primary">Submit Feedback</button>
            </form>
        </div>
    );
};

export default Feedback;
