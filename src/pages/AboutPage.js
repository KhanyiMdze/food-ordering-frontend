import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { FaUtensils, FaTruck, FaHeart } from 'react-icons/fa';

function AboutPage() {
    return (
        <>
            {/* Hero Section with Background */}
            <div
                className="py-5 text-white position-relative"
                style={{
                    backgroundImage: 'url(https://images.unsplash.com/photo-1482049016688-3d4b1faf1b8b?w=1600&h=500&fit=crop)',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    minHeight: '280px'
                }}
            >
                <div
                    className="position-absolute top-0 start-0 w-100 h-100"
                    style={{ background: 'rgba(0,0,0,0.55)' }}
                ></div>
                <Container className="position-relative py-5 text-center">
                    <h1 className="display-3 fw-bold">About FoodOrder</h1>
                    <p className="lead fs-4">Your favorite food, delivered to your doorstep</p>
                </Container>
            </div>

            <Container className="py-5">
                <Row className="g-4">
                    <Col md={4}>
                        <Card className="h-100 border-0 shadow-sm text-center">
                            <Card.Body className="p-4">
                                <div className="display-1 text-primary mb-3">
                                    <FaUtensils />
                                </div>
                                <Card.Title className="fw-bold">Quality Food</Card.Title>
                                <Card.Text className="text-muted">
                                    We partner with the best restaurants to bring you high-quality, delicious meals.
                                </Card.Text>
                            </Card.Body>
                        </Card>
                    </Col>

                    <Col md={4}>
                        <Card className="h-100 border-0 shadow-sm text-center">
                            <Card.Body className="p-4">
                                <div className="display-1 text-primary mb-3">
                                    <FaTruck />
                                </div>
                                <Card.Title className="fw-bold">Fast Delivery</Card.Title>
                                <Card.Text className="text-muted">
                                    Our delivery team ensures your food arrives fresh and hot, right on time.
                                </Card.Text>
                            </Card.Body>
                        </Card>
                    </Col>

                    <Col md={4}>
                        <Card className="h-100 border-0 shadow-sm text-center">
                            <Card.Body className="p-4">
                                <div className="display-1 text-primary mb-3">
                                    <FaHeart />
                                </div>
                                <Card.Title className="fw-bold">Customer First</Card.Title>
                                <Card.Text className="text-muted">
                                    Your satisfaction is our priority. We're here to make your experience amazing.
                                </Card.Text>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            </Container>
        </>
    );
}

export default AboutPage;