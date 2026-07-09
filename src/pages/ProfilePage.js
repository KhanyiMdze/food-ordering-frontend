import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Card, Button, Alert, Spinner, Modal, Form } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt, FaUserTag, FaCheckCircle, FaEdit, FaKey } from 'react-icons/fa';
import api from '../services/api';

function ProfilePage() {
    const navigate = useNavigate();
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // Edit Profile Modal
    const [showEditModal, setShowEditModal] = useState(false);
    const [editForm, setEditForm] = useState({ name: '', phoneNumber: '', address: '' });
    const [editLoading, setEditLoading] = useState(false);
    const [editSuccess, setEditSuccess] = useState('');

    // Change Password Modal
    const [showPasswordModal, setShowPasswordModal] = useState(false);
    const [passwordForm, setPasswordForm] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
    });
    const [passwordLoading, setPasswordLoading] = useState(false);
    const [passwordError, setPasswordError] = useState('');
    const [passwordSuccess, setPasswordSuccess] = useState('');

    useEffect(() => {
        const token = localStorage.getItem('authToken');
        if (!token) {
            navigate('/login');
            return;
        }
        fetchProfile();
    }, [navigate]);

    const fetchProfile = () => {
        setLoading(true);
        api.get('/api/auth/me')
            .then(response => {
                setProfile(response.data.data);
                setEditForm({
                    name: response.data.data.name,
                    phoneNumber: response.data.data.phoneNumber || '',
                    address: response.data.data.address || ''
                });
                setLoading(false);
            })
            .catch(err => {
                setError('Failed to load profile');
                setLoading(false);
                if (err.response?.status === 401) {
                    navigate('/login');
                }
            });
    };

    // Edit Profile
    const handleEditSubmit = async (e) => {
        e.preventDefault();
        setEditLoading(true);
        setEditSuccess('');
        try {
            await api.put('/api/auth/me', editForm);
            setEditSuccess('Profile updated successfully!');
            fetchProfile();
            setTimeout(() => setShowEditModal(false), 1000);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to update profile');
        } finally {
            setEditLoading(false);
        }
    };

    // Change Password
    const handlePasswordSubmit = async (e) => {
        e.preventDefault();
        setPasswordError('');
        setPasswordSuccess('');
        setPasswordLoading(true);

        if (passwordForm.newPassword !== passwordForm.confirmPassword) {
            setPasswordError('Passwords do not match');
            setPasswordLoading(false);
            return;
        }

        if (passwordForm.newPassword.length < 6) {
            setPasswordError('Password must be at least 6 characters');
            setPasswordLoading(false);
            return;
        }

        try {
            await api.put('/api/auth/me/password', {
                currentPassword: passwordForm.currentPassword,
                newPassword: passwordForm.newPassword,
                confirmPassword: passwordForm.confirmPassword
            });
            setPasswordSuccess('Password changed successfully!');
            setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
            setTimeout(() => {
                setShowPasswordModal(false);
                setPasswordSuccess('');
            }, 1500);
        } catch (err) {
            setPasswordError(err.response?.data?.message || 'Failed to change password');
        } finally {
            setPasswordLoading(false);
        }
    };

    if (loading) {
        return (
            <Container className="py-5 text-center">
                <Spinner animation="border" variant="primary" />
                <p className="mt-3">Loading profile...</p>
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
            <h2 className="fw-bold mb-4 d-flex align-items-center gap-2">
                <FaUser /> My Profile
            </h2>

            <Row className="justify-content-center">
                <Col md={8}>
                    <Card className="border-0 shadow-sm">
                        <Card.Body className="p-5">
                            <div className="text-center mb-4">
                                <div className="display-1 mb-3" style={{ color: '#ff6b00' }}>
                                    <FaUser size={60} />
                                </div>
                                <h2 className="fw-bold">{profile?.name}</h2>
                                <p className="text-muted">{profile?.email}</p>
                            </div>

                            <hr />

                            <div className="d-flex flex-column gap-3">
                                <div className="d-flex align-items-center gap-3">
                                    <FaEnvelope className="text-primary" size={20} />
                                    <div>
                                        <small className="text-muted d-block">Email</small>
                                        <span>{profile?.email}</span>
                                    </div>
                                </div>

                                <div className="d-flex align-items-center gap-3">
                                    <FaPhone className="text-success" size={20} />
                                    <div>
                                        <small className="text-muted d-block">Phone</small>
                                        <span>{profile?.phoneNumber || 'Not provided'}</span>
                                    </div>
                                </div>

                                <div className="d-flex align-items-center gap-3">
                                    <FaMapMarkerAlt className="text-danger" size={20} />
                                    <div>
                                        <small className="text-muted d-block">Address</small>
                                        <span>{profile?.address || 'Not provided'}</span>
                                    </div>
                                </div>

                                <div className="d-flex align-items-center gap-3">
                                    <FaUserTag className="text-warning" size={20} />
                                    <div>
                                        <small className="text-muted d-block">Roles</small>
                                        <span>{profile?.roles?.join(', ') || 'No roles assigned'}</span>
                                    </div>
                                </div>

                                <div className="d-flex align-items-center gap-3">
                                    <FaCheckCircle className={profile?.active ? 'text-success' : 'text-danger'} size={20} />
                                    <div>
                                        <small className="text-muted d-block">Account Status</small>
                                        <span className={profile?.active ? 'text-success' : 'text-danger'}>
                                            {profile?.active ? 'Active ✅' : 'Inactive ❌'}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <hr />

                            <div className="d-flex gap-3 mt-3">
                                <Button
                                    variant="outline-primary"
                                    className="d-flex align-items-center gap-2 rounded-pill px-4"
                                    onClick={() => setShowEditModal(true)}
                                >
                                    <FaEdit /> Edit Profile
                                </Button>
                                <Button
                                    variant="outline-danger"
                                    className="d-flex align-items-center gap-2 rounded-pill px-4"
                                    onClick={() => setShowPasswordModal(true)}
                                >
                                    <FaKey /> Change Password
                                </Button>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>

            {/* Edit Profile Modal */}
            <Modal show={showEditModal} onHide={() => setShowEditModal(false)}>
                <Modal.Header closeButton>
                    <Modal.Title><FaEdit className="me-2" /> Edit Profile</Modal.Title>
                </Modal.Header>
                <Form onSubmit={handleEditSubmit}>
                    <Modal.Body>
                        {editSuccess && <Alert variant="success">{editSuccess}</Alert>}
                        {error && <Alert variant="danger">{error}</Alert>}
                        <Form.Group className="mb-3">
                            <Form.Label>Full Name</Form.Label>
                            <Form.Control
                                type="text"
                                value={editForm.name}
                                onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                                required
                            />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Phone Number</Form.Label>
                            <Form.Control
                                type="tel"
                                value={editForm.phoneNumber}
                                onChange={(e) => setEditForm({ ...editForm, phoneNumber: e.target.value })}
                            />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Address</Form.Label>
                            <Form.Control
                                type="text"
                                value={editForm.address}
                                onChange={(e) => setEditForm({ ...editForm, address: e.target.value })}
                            />
                        </Form.Group>
                    </Modal.Body>
                    <Modal.Footer>
                        <Button variant="secondary" onClick={() => setShowEditModal(false)}>Cancel</Button>
                        <Button variant="primary" type="submit" disabled={editLoading}>
                            {editLoading ? 'Saving...' : 'Save Changes'}
                        </Button>
                    </Modal.Footer>
                </Form>
            </Modal>

            {/* Change Password Modal */}
            <Modal show={showPasswordModal} onHide={() => setShowPasswordModal(false)}>
                <Modal.Header closeButton>
                    <Modal.Title><FaKey className="me-2" /> Change Password</Modal.Title>
                </Modal.Header>
                <Form onSubmit={handlePasswordSubmit}>
                    <Modal.Body>
                        {passwordError && <Alert variant="danger">{passwordError}</Alert>}
                        {passwordSuccess && <Alert variant="success">{passwordSuccess}</Alert>}
                        <Form.Group className="mb-3">
                            <Form.Label>Current Password</Form.Label>
                            <Form.Control
                                type="password"
                                value={passwordForm.currentPassword}
                                onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })}
                                required
                            />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>New Password (min 6 characters)</Form.Label>
                            <Form.Control
                                type="password"
                                value={passwordForm.newPassword}
                                onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                                required
                                minLength={6}
                            />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Confirm New Password</Form.Label>
                            <Form.Control
                                type="password"
                                value={passwordForm.confirmPassword}
                                onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
                                required
                            />
                        </Form.Group>
                    </Modal.Body>
                    <Modal.Footer>
                        <Button variant="secondary" onClick={() => setShowPasswordModal(false)}>Cancel</Button>
                        <Button variant="danger" type="submit" disabled={passwordLoading}>
                            {passwordLoading ? 'Changing...' : 'Change Password'}
                        </Button>
                    </Modal.Footer>
                </Form>
            </Modal>
        </Container>
    );
}

export default ProfilePage;