import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Card, Alert, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

function ProfilePage() {
    const navigate = useNavigate();
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        // Check if user is logged in
        const token = localStorage.getItem('authToken');
        if (!token) {
            navigate('/login');
            return;
        }

        // Fetch user profile
        api.get('/api/auth/me')
            .then(response => {
                setProfile(response.data.data);
                setLoading(false);
            })
            .catch(err => {
                setError('Failed to load profile');
                setLoading(false);
                if (err.response?.status === 401 || err.response?.status === 403) {
                    localStorage.removeItem('authToken');
                    navigate('/login');
                }
            });
    }, [navigate]);

    if (loading) {
        return (
            <Container className="py-5 text-center">
                <p>Loading profile...</p>
            </Container>
        );
    }

    if (error) {
        return (
            <Container className="py-5">
                <Alert variant="danger">{error}</Alert>
            </Container>
        );
    }

    return (
        <Container className="py-5">
            <Row className="justify-content-center">
                <Col md={8}>
                    <Card className="shadow-sm border-0">
                        <Card.Body className="p-5">
                            <div className="text-center mb-4">
                                <div className="display-1 mb-3">👤</div>
                                <h2 className="fw-bold">{profile?.name}</h2>
                                <p className="text-muted">{profile?.email}</p>
                            </div>

                            <hr />

                            <Row>
                                <Col md={6}>
                                    <p><strong>Phone:</strong> {profile?.phoneNumber || 'Not provided'}</p>
                                </Col>
                                <Col md={6}>
                                    <p><strong>Address:</strong> {profile?.address || 'Not provided'}</p>
                                </Col>
                            </Row>

                            <div className="mt-4">
                                <p><strong>Roles:</strong> {profile?.roles?.join(', ') || 'No roles assigned'}</p>
                                <p><strong>Account Status:</strong> {profile?.active ? 'Active ✅' : 'Inactive ❌'}</p>
                            </div>

                            <div className="mt-4 d-flex gap-3">
                                <Button variant="outline-primary">Edit Profile</Button>
                                <Button variant="outline-danger">Change Password</Button>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
}

export default ProfilePage;