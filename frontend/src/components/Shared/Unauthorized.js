import React from 'react';
import { Link } from 'react-router-dom';

const Unauthorized = () => {
    return (
        <div className="container mt-5">
            <div className="alert alert-danger" role="alert">
                <h4 className="alert-heading">Unauthorized Access</h4>
                <p>You do not have permission to view this page.</p>
                <hr />
                <p className="mb-0">Please <Link to="/login">login</Link> with the appropriate credentials or go back to the <Link to="/">home page</Link>.</p>
            </div>
        </div>
    );
};

export default Unauthorized;
