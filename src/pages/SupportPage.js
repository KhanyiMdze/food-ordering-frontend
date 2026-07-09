import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button } from 'react-bootstrap';
import { FaHeadset, FaEnvelope, FaPhone, FaClock } from 'react-icons/fa';

function SupportPage() {
    const [form, setForm] = useState({ name: '', email: '', message: '' });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Support request submitted! We will get back to you soon.');
        setForm({ name: '', email: '', message: '' });
    };

    return (
        <Container className="py-5">
            <h1 className="fw-bold d-flex align-items-center gap-3 mb-4">
                <FaHeadset /> Help & Support
            </h1>
            <p className="text-muted mb-4">We're here to help you with any questions or issues.</p>

            <Row className="g-4">
                <Col md={6}>
                    <Card className="border-0 shadow-sm h-100">
                        <Card.Body className="p-4">
                            <h5 className="fw-bold">Contact Us</h5>
                            <Form onSubmit={handleSubmit}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Your Name</Form.Label>
                                    <Form.Control
                                        type="text"
                                        name="name"
                                        value={form.name}
                                        onChange={handleChange}
                                        placeholder="Enter your name"
                                        required
                                    />
                                </Form.Group>
                                <Form.Group className="mb-3">
                                    <Form.Label>Email Address</Form.Label>
                                    <Form.Control
                                        type="email"
                                        name="email"
                                        value={form.email}
                                        onChange={handleChange}
                                        placeholder="Enter your email"
                                        required
                                    />
                                </Form.Group>
                                <Form.Group className="mb-3">
                                    <Form.Label>Message</Form.Label>
                                    <Form.Control
                                        as="textarea"
                                        name="message"
                                        value={form.message}
                                        onChange={handleChange}
                                        rows={4}
                                        placeholder="Describe your issue..."
                                        required
                                    />
                                </Form.Group>
                                <Button variant="primary" type="submit" className="rounded-pill px-4">
                                    Send Message
                                </Button>
                            </Form>
                        </Card.Body>
                    </Card>
                </Col>

                <Col md={6}>
                    <Card className="border-0 shadow-sm h-100">
                        <Card.Body className="p-4">
                            <h5 className="fw-bold">Other Ways to Reach Us</h5>
                            <div className="mt-3">
                                <p className="d-flex align-items-center gap-2">
                                    <FaEnvelope className="text-primary" /> support@foodorder.co.za
                                </p>
                                <p className="d-flex align-items-center gap-2">
                                    <FaPhone className="text-primary" /> +27 82 123 4567
                                </p>
                                <p className="d-flex align-items-center gap-2">
                                    <FaClock className="text-primary" /> Mon–Fri, 8:00 AM – 8:00 PM
                                </p>
                            </div>
                            <hr />
                            <h6 className="fw-bold">Frequently Asked Questions</h6>
                            <ul className="text-muted">
                                <li>How do I place an order?</li>
                                <li>How can I track my delivery?</li>
                                <li>What payment methods are accepted?</li>
                                <li>How do I cancel my order?</li>
                            </ul>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
}

export default SupportPage;