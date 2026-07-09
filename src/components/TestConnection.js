import React, { useEffect, useState } from 'react';
import api from '../services/api';

function TestConnection() {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        // Test the connection to your backend
        api.get('/api/categories')
            .then(response => {
                // The response data is wrapped in your Response<T> wrapper
                setCategories(response.data.data);
                setLoading(false);
            })
            .catch(err => {
                setError('Failed to connect to backend: ' + err.message);
                setLoading(false);
            });
    }, []);

    if (loading) return <div>Loading categories from backend...</div>;
    if (error) return <div style={{ color: 'red' }}> {error}</div>;
    if (categories.length === 0) return <div>No categories found</div>;

    return (
        <div>
            <h2> Connected to Backend!</h2>
            <p>Successfully fetched {categories.length} categories:</p>
            <ul>
                {categories.map(category => (
                    <li key={category.id}>{category.name}</li>
                ))}
            </ul>
        </div>
    );
}

export default TestConnection;