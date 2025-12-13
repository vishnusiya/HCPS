import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";
import axiosInstance from '../../api/axios';
import { useNavigate } from 'react-router-dom';

const BookAppointment = () => {
    const { register, handleSubmit, setValue, formState: { errors } } = useForm();
    const [doctors, setDoctors] = useState([]);
    const [startDate, setStartDate] = useState(new Date());
    const navigate = useNavigate();

    useEffect(() => {
        register('appointment_date');
        const fetchDoctors = async () => {
            try {
                const response = await axiosInstance.get('doctors/');
                setDoctors(response.data);
            } catch (error) {
                console.error('Failed to fetch doctors', error);
            }
        };
        fetchDoctors();
    }, [register]);

    const onSubmit = async (data) => {
        try {
            await axiosInstance.post('appointments/', data);
            navigate('/patient');
        } catch (error) {
            console.error('Failed to book appointment', error);
        }
    };

    return (
        <div className="container mt-5">
            <h2>Book an Appointment</h2>
            <form onSubmit={handleSubmit(onSubmit)}>
                <div className="mb-3">
                    <label className="form-label">Doctor</label>
                    <select className={`form-select ${errors.doctor_id ? 'is-invalid' : ''}`} {...register('doctor_id', { required: 'Please select a doctor' })}>
                        <option value="">Select a Doctor</option>
                        {doctors.map(doctor => (
                            <option key={doctor.id} value={doctor.id}>
                                Dr. {doctor.user.first_name} {doctor.user.last_name} - {doctor.specialization}
                            </option>
                        ))}
                    </select>
                    {errors.doctor_id && <div className="invalid-feedback">{errors.doctor_id.message}</div>}
                </div>
                <div className="mb-3">
                    <label className="form-label">Appointment Date</label>
                    <DatePicker
                        selected={startDate}
                        onChange={(date) => {
                            setStartDate(date);
                            setValue('appointment_date', date.toISOString());
                        }}
                        showTimeSelect
                        dateFormat="Pp"
                        className="form-control"
                    />
                </div>
                <div className="mb-3">
                    <label className="form-label">Reason</label>
                    <textarea
                        className={`form-control ${errors.reason ? 'is-invalid' : ''}`}
                        {...register('reason', { required: 'Please provide a reason for your visit' })}
                    />
                    {errors.reason && <div className="invalid-feedback">{errors.reason.message}</div>}
                </div>
                <button type="submit" className="btn btn-primary">Book Appointment</button>
            </form>
        </div>
    );
};

export default BookAppointment;
