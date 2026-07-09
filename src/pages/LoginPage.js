import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert, Modal } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';

function LoginPage() {
    const navigate = useNavigate();

    // Login form state
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    // Forgot Password Modal states
    const [showForgotModal, setShowForgotModal] = useState(false);
    const [forgotStep, setForgotStep] = useState(1); // 1=email, 2=otp, 3=reset
    const [forgotEmail, setForgotEmail] = useState('');
    const [otp, setOtp] = useState('');
    const [resetToken, setResetToken] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [forgotLoading, setForgotLoading] = useState(false);
    const [forgotError, setForgotError] = useState('');
    const [forgotSuccess, setForgotSuccess] = useState('');

    // Clear login form on mount
    useEffect(() => {
        setFormData({ email: '', password: '' });
    }, []);

    // Reset modal when closed
    const handleCloseForgotModal = () => {
        setShowForgotModal(false);
        setForgotStep(1);
        setForgotEmail('');
        setOtp('');
        setResetToken('');
        setNewPassword('');
        setForgotError('');
        setForgotSuccess('');
        setForgotLoading(false);
    };

    // ---------- LOGIN ----------
    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const response = await api.post('/api/auth/login', formData);
            const { token, refreshToken, name, roles } = response.data.data;

            localStorage.setItem('authToken', token);
            localStorage.setItem('refreshToken', refreshToken);
            localStorage.setItem('userName', name);
            localStorage.setItem('userRoles', JSON.stringify(roles));

            navigate('/');
            window.location.reload();
        } catch (err) {
            setError(err.response?.data?.message || 'Login failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    // ---------- FORGOT PASSWORD ----------
    const handleSendOtp = async () => {
        setForgotError('');
        setForgotSuccess('');
        setForgotLoading(true);

        try {
            await api.post(`/api/auth/forgot-password?email=${forgotEmail}`);
            setForgotSuccess('OTP sent to your email. Please check your inbox.');
            setForgotStep(2);
        } catch (err) {
            setForgotError(err.response?.data?.message || 'Failed to send OTP. Please try again.');
        } finally {
            setForgotLoading(false);
        }
    };

    const handleVerifyOtp = async () => {
        setForgotError('');
        setForgotSuccess('');
        setForgotLoading(true);

        try {
            const response = await api.post(`/api/auth/verify-otp?email=${forgotEmail}&otp=${otp}`);
            setResetToken(response.data.data);
            setForgotSuccess('OTP verified! Please set your new password.');
            setForgotStep(3);
        } catch (err) {
            setForgotError(err.response?.data?.message || 'Invalid OTP. Please try again.');
        } finally {
            setForgotLoading(false);
        }
    };

    const handleResetPassword = async () => {
        setForgotError('');
        setForgotSuccess('');
        setForgotLoading(true);

        if (newPassword.length < 6) {
            setForgotError('Password must be at least 6 characters.');
            setForgotLoading(false);
            return;
        }

        try {
            await api.post(`/api/auth/reset-password?token=${resetToken}&newPassword=${newPassword}`);
            setForgotSuccess('Password reset successfully! You can now login with your new password.');
            setTimeout(() => {
                handleCloseForgotModal();
            }, 2000);
        } catch (err) {
            setForgotError(err.response?.data?.message || 'Failed to reset password. Please try again.');
        } finally {
            setForgotLoading(false);
        }
    };

    // ---------- RENDER ----------
    return (
        <>
            <Container className="py-5">
                <Row className="justify-content-center">
                    <Col md={6} lg={5}>
                        <Card className="shadow-sm border-0">
                            <Card.Body className="p-5">
                                <h2 className="text-center fw-bold mb-4">Sign In</h2>
                                {error && <Alert variant="danger">{error}</Alert>}
                                <Form onSubmit={handleSubmit}>
                                    <Form.Group className="mb-3">
                                        <Form.Label>Email Address</Form.Label>
                                        <Form.Control
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            placeholder="Enter your email"
                                            autoComplete="off"
                                            required
                                        />
                                    </Form.Group>
                                    <Form.Group className="mb-3">
                                        <Form.Label>Password</Form.Label>
                                        <Form.Control
                                            type="password"
                                            name="password"
                                            value={formData.password}
                                            onChange={handleChange}
                                            placeholder="Enter your password"
                                            autoComplete="new-password"
                                            required
                                        />
                                    </Form.Group>
                                    <Button
                                        variant="primary"
                                        type="submit"
                                        className="w-100 rounded-pill py-2"
                                        disabled={loading}
                                    >
                                        {loading ? 'Signing in...' : 'Sign In'}
                                    </Button>
                                    <div className="text-center mt-2">
                                        <Button
                                            variant="link"
                                            className="p-0 text-muted"
                                            onClick={() => setShowForgotModal(true)}
                                            style={{ fontSize: '0.9rem', textDecoration: 'none' }}
                                        >
                                            Forgot Password?
                                        </Button>
                                    </div>
                                </Form>
                                <div className="text-center mt-3">
                                    <p className="text-muted">
                                        Don't have an account?{' '}
                                        <Link to="/register" className="text-primary fw-bold">
                                            Sign Up
                                        </Link>
                                    </p>
                                </div>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            </Container>

            {/* ---------- FORGOT PASSWORD MODAL ---------- */}
            <Modal show={showForgotModal} onHide={handleCloseForgotModal} centered>
                <Modal.Header closeButton>
                    <Modal.Title>
                        {forgotStep === 1 && 'Reset Password'}
                        {forgotStep === 2 && 'Verify OTP'}
                        {forgotStep === 3 && 'Set New Password'}
                    </Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    {forgotError && <Alert variant="danger">{forgotError}</Alert>}
                    {forgotSuccess && <Alert variant="success">{forgotSuccess}</Alert>}

                    {forgotStep === 1 && (
                        <>
                            <p className="text-muted">
                                Enter your email address and we'll send you a 6-digit OTP to reset your password.
                            </p>
                            <Form.Group className="mb-3">
                                <Form.Label>Email Address</Form.Label>
                                <Form.Control
                                    type="email"
                                    value={forgotEmail}
                                    onChange={(e) => setForgotEmail(e.target.value)}
                                    placeholder="Enter your registered email"
                                    required
                                />
                            </Form.Group>
                            <Button
                                variant="primary"
                                className="w-100 rounded-pill py-2"
                                onClick={handleSendOtp}
                                disabled={forgotLoading || !forgotEmail}
                            >
                                {forgotLoading ? 'Sending...' : 'Send OTP'}
                            </Button>
                        </>
                    )}

                    {forgotStep === 2 && (
                        <>
                            <p className="text-muted">
                                We sent a 6-digit OTP to <strong>{forgotEmail}</strong>. Enter it below.
                            </p>
                            <Form.Group className="mb-3">
                                <Form.Label>OTP Code</Form.Label>
                                <Form.Control
                                    type="text"
                                    value={otp}
                                    onChange={(e) => setOtp(e.target.value)}
                                    placeholder="Enter 6-digit OTP"
                                    maxLength={6}
                                    required
                                />
                            </Form.Group>
                            <Button
                                variant="primary"
                                className="w-100 rounded-pill py-2"
                                onClick={handleVerifyOtp}
                                disabled={forgotLoading || otp.length < 6}
                            >
                                {forgotLoading ? 'Verifying...' : 'Verify OTP'}
                            </Button>
                            <div className="text-center mt-2">
                                <Button
                                    variant="link"
                                    size="sm"
                                    onClick={() => { setForgotStep(1); setForgotError(''); setForgotSuccess(''); }}
                                >
                                    ← Back to email
                                </Button>
                            </div>
                        </>
                    )}

                    {forgotStep === 3 && (
                        <>
                            <p className="text-muted">
                                Enter your new password (min 6 characters).
                            </p>
                            <Form.Group className="mb-3">
                                <Form.Label>New Password</Form.Label>
                                <Form.Control
                                    type="password"
                                    value={newPassword}
                                    onChange={(e) => setNewPassword(e.target.value)}
                                    placeholder="Enter new password"
                                    minLength={6}
                                    required
                                />
                            </Form.Group>
                            <Button
                                variant="success"
                                className="w-100 rounded-pill py-2"
                                onClick={handleResetPassword}
                                disabled={forgotLoading || newPassword.length < 6}
                            >
                                {forgotLoading ? 'Resetting...' : 'Reset Password'}
                            </Button>
                            <div className="text-center mt-2">
                                <Button
                                    variant="link"
                                    size="sm"
                                    onClick={() => { setForgotStep(2); setForgotError(''); setForgotSuccess(''); }}
                                >
                                    ← Back to OTP
                                </Button>
                            </div>
                        </>
                    )}
                </Modal.Body>
            </Modal>
        </>
    );
}

export default LoginPage;