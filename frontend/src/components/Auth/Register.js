import React from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Register = () => {
    const { register: registerUser } = useAuth();
    const { register, handleSubmit, watch, formState: { errors } } = useForm();
    const navigate = useNavigate();
    const role = watch('role');

    const onSubmit = async (data) => {
        try {
            await registerUser(data);
            navigate('/login');
        } catch (error) {
            console.error('Registration failed', error);
        }
    };

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-6">
                    <div className="card">
                        <div className="card-header">Register</div>
                        <div className="card-body">
                            <form onSubmit={handleSubmit(onSubmit)}>
                                <div className="mb-3">
                                    <label className="form-label">Username</label>
                                    <input
                                        type="text"
                                        className={`form-control ${errors.username ? 'is-invalid' : ''}`}
                                        {...register('username', { required: 'Username is required' })}
                                    />
                                    {errors.username && <div className="invalid-feedback">{errors.username.message}</div>}
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">Email</label>
                                    <input
                                        type="email"
                                        className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                                        {...register('email', { required: 'Email is required' })}
                                    />
                                    {errors.email && <div className="invalid-feedback">{errors.email.message}</div>}
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">Password</label>
                                    <input
                                        type="password"
                                        className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                                        {...register('password', { required: 'Password is required' })}
                                    />
                                    {errors.password && <div className="invalid-feedback">{errors.password.message}</div>}
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">Role</label>
                                    <select className={`form-select ${errors.role ? 'is-invalid' : ''}`} {...register('role', { required: 'Role is required' })}>
                                        <option value="">Select Role</option>
                                        <option value="patient">Patient</option>
                                        <option value="doctor">Doctor</option>
                                        <option value="admin">Admin</option>
                                    </select>
                                    {errors.role && <div className="invalid-feedback">{errors.role.message}</div>}
                                </div>

                                {role === 'doctor' && (
                                    <>
                                        <div className="mb-3">
                                            <label className="form-label">Specialization</label>
                                            <input type="text" className="form-control" {...register('specialization', { required: 'Specialization is required' })} />
                                        </div>
                                        <div className="mb-3">
                                            <label className="form-label">License Number</label>
                                            <input type="text" className="form-control" {...register('license_number', { required: 'License number is required' })} />
                                        </div>
                                        <div className="mb-3">
                                            <label className="form-label">Phone Number</label>
                                            <input type="text" className="form-control" {...register('phone_number')} />
                                        </div>
                                        <div className="mb-3">
                                            <label className="form-label">Address</label>
                                            <input type="text" className="form-control" {...register('address')} />
                                        </div>
                                    </>
                                )}

                                {role === 'patient' && (
                                    <>
                                        <div className="mb-3">
                                            <label className="form-label">Date of Birth</label>
                                            <input type="date" className="form-control" {...register('date_of_birth')} />
                                        </div>
                                        <div className="mb-3">
                                            <label className="form-label">Address</label>
                                            <input type="text" className="form-control" {...register('address')} />
                                        </div>
                                        <div className="mb-3">
                                            <label className="form-label">Phone Number</label>
                                            <input type="text" className="form-control" {...register('phone_number')} />
                                        </div>
                                        <div className="mb-3">
                                            <label className="form-label">Blood Type</label>
                                            <input type="text" className="form-control" {...register('blood_type')} />
                                        </div>
                                    </>
                                )}

                                <button type="submit" className="btn btn-primary">Register</button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Register;
