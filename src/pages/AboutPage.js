import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';

function AboutPage() {
    return (
        <Container className="py-5">
            <Row className="text-center mb-5">
                <Col>
                    <h1 className="display-4 fw-bold">About FoodOrder</h1>
                    <p className="lead text-muted">Your favorite food, delivered to your doorstep</p>
                </Col>
            </Row>

            <Row className="g-4">
                <Col md={4}>
                    <Card className="h-100 border-0 shadow-sm text-center">
                        <Card.Body className="p-4">
                            <div className="display-1 text-primary mb-3">🍕</div>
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
                            <div className="display-1 text-primary mb-3">🚀</div>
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
                            <div className="display-1 text-primary mb-3">❤️</div>
                            <Card.Title className="fw-bold">Customer First</Card.Title>
                            <Card.Text className="text-muted">
                                Your satisfaction is our priority. We're here to make your experience amazing.
                            </Card.Text>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
}

export default AboutPage;