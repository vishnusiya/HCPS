import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import axiosInstance from '../../api/axios';
import { useNavigate } from 'react-router-dom';

const OrganDonation = () => {
    const { register, handleSubmit, setValue, formState: { errors } } = useForm();
    const [donorProfile, setDonorProfile] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchDonorProfile = async () => {
            try {
                const response = await axiosInstance.get('organ-donors/');
                if (response.data.length > 0) {
                    setDonorProfile(response.data[0]);
                    setValue('organ_to_donate', response.data[0].organ_to_donate);
                    setValue('blood_type', response.data[0].blood_type);
                    setValue('contact_number', response.data[0].contact_number);
                }
            } catch (error) {
                console.error('Failed to fetch donor profile', error);
            }
        };
        fetchDonorProfile();
    }, [setValue]);

    const onSubmit = async (data) => {
        try {
            if (donorProfile) {
                await axiosInstance.put(`organ-donors/${donorProfile.id}/`, data);
            } else {
                await axiosInstance.post('organ-donors/', data);
            }
            navigate('/patient');
        } catch (error) {
            console.error('Failed to save organ donor profile', error);
        }
    };

    return (
        <div className="container mt-5">
            <h2>Organ Donation Registration</h2>
            <form onSubmit={handleSubmit(onSubmit)}>
                <div className="mb-3">
                    <label className="form-label">Organ to Donate</label>
                    <input
                        type="text"
                        className={`form-control ${errors.organ_to_donate ? 'is-invalid' : ''}`}
                        {...register('organ_to_donate', { required: 'This field is required' })}
                    />
                    {errors.organ_to_donate && <div className="invalid-feedback">{errors.organ_to_donate.message}</div>}
                </div>
                <div className="mb-3">
                    <label className="form-label">Blood Type</label>
                    <input
                        type="text"
                        className={`form-control ${errors.blood_type ? 'is-invalid' : ''}`}
                        {...register('blood_type', { required: 'This field is required' })}
                    />
                    {errors.blood_type && <div className="invalid-feedback">{errors.blood_type.message}</div>}
                </div>
                <div className="mb-3">
                    <label className="form-label">Contact Number</label>
                    <input
                        type="text"
                        className={`form-control ${errors.contact_number ? 'is-invalid' : ''}`}
                        {...register('contact_number', { required: 'This field is required' })}
                    />
                    {errors.contact_number && <div className="invalid-feedback">{errors.contact_number.message}</div>}
                </div>
                <button type="submit" className="btn btn-primary">{donorProfile ? 'Update' : 'Register'}</button>
            </form>
        </div>
    );
};

export default OrganDonation;
