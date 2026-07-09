import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { useCart } from '../context/CartContext';

function HomePage() {
    const [categories, setCategories] = useState([]);
    const [featuredItems, setFeaturedItems] = useState([]);
    const { addToCart } = useCart();

    useEffect(() => {
        // Fetch categories
        api.get('/api/categories')
            .then(res => setCategories(res.data.data || []))
            .catch(err => console.error('Error fetching categories:', err));

        // Fetch featured items (first 4 menu items)
        api.get('/api/menu?page=0&size=4')
            .then(res => {
                const content = res.data.data?.content || [];
                console.log('📦 Featured Items with images:', content);
                setFeaturedItems(content);
            })
            .catch(err => console.error('Error fetching menu:', err));
    }, []);

    const handleAddToCart = (item) => {
        addToCart({
            id: item.id,
            name: item.name,
            price: item.price,
            imageUrl: item.imageUrl
        });
        alert(`${item.name} added to cart!`);
    };

    // Helper to get image URL with fallback
    const getImageUrl = (item) => {
        if (item.imageUrl && item.imageUrl !== 'https://placehold.co/300') {
            return item.imageUrl;
        }
        // Fallback images by category/name
        const fallbackImages = {
            'Cheese Burger': 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&h=200&fit=crop',
            'Chicken Burger': 'https://images.unsplash.com/photo-1553979459-d2229ba743bb?w=300&h=200&fit=crop',
            'Veggie Burger': 'https://images.unsplash.com/photo-1525059696034-4967a8e1dca2?w=300&h=200&fit=crop',
            'Chicken Wrap': 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=300&h=200&fit=crop',
            'Pepperoni Pizza': 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=300&h=200&fit=crop',
            'Margherita Pizza': 'https://images.unsplash.com/photo-1574071318508-1cd2b5aec51a?w=300&h=200&fit=crop',
            'BBQ Chicken Pizza': 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=300&h=200&fit=crop',
            'Veggie Pizza': 'https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=300&h=200&fit=crop',
            'Coke 500ml': 'https://images.unsplash.com/photo-1583258292688-d0213dc5a3a8?w=300&h=200&fit=crop',
            'Sprite 500ml': 'https://images.unsplash.com/photo-1625772299848-391b6a87d7b3?w=300&h=200&fit=crop',
            'Fresh Orange Juice': 'https://images.unsplash.com/photo-1613478223719-2ab802602423?w=300&h=200&fit=crop',
            'Milkshake': 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=300&h=200&fit=crop',
            'Chocolate Cake': 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=300&h=200&fit=crop',
            'Ice Cream': 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=300&h=200&fit=crop',
            'Caesar Salad': 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=300&h=200&fit=crop',
            'Greek Salad': 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=300&h=200&fit=crop'
        };
        return fallbackImages[item.name] || 'https://via.placeholder.com/300x200/ff6b00/white?text=' + item.name;
    };

    return (
        <>
            {/* Hero Section */}
            <div className="bg-primary text-white py-5" style={{ background: 'linear-gradient(135deg, #ff6b00, #ff8c00)' }}>
                <Container className="py-5 text-center">
                    <h1 className="display-2 fw-bold">🍔 Craving Something?</h1>
                    <p className="lead fs-3">Order your favorite food and get it delivered fast!</p>
                    <Button as={Link} to="/menu" variant="light" size="lg" className="mt-3 rounded-pill px-5">
                        Browse Menu
                    </Button>
                </Container>
            </div>

            <Container className="py-5">
                {/* Categories */}
                <h2 className="mb-4 fw-bold">Explore Categories</h2>
                <Row className="mb-5">
                    {categories.map(category => (
                        <Col key={category.id} md={2} sm={4} xs={6} className="mb-3">
                            <Card className="text-center h-100 border-0 shadow-sm category-card">
                                <Card.Body className="d-flex flex-column align-items-center justify-content-center">
                                    <div className="display-4 mb-2">
                                        {category.name === 'Fast Food' && '🍔'}
                                        {category.name === 'Pizza' && '🍕'}
                                        {category.name === 'Drinks' && '🥤'}
                                        {category.name === 'Desserts' && '🍰'}
                                        {category.name === 'Salads' && '🥗'}
                                    </div>
                                    <Card.Title className="fs-6">{category.name}</Card.Title>
                                    <Button
                                        as={Link}
                                        to={`/menu?category=${category.id}`}
                                        variant="outline-primary"
                                        size="sm"
                                        className="mt-2 rounded-pill"
                                    >
                                        View
                                    </Button>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))}
                </Row>

                {/* Featured Items */}
                <h2 className="mb-4 fw-bold">🔥 Featured Items</h2>
                <Row>
                    {featuredItems.map(item => (
                        <Col key={item.id} md={3} sm={6} className="mb-4">
                            <Card className="h-100 border-0 shadow-sm">
                                <Card.Img
                                    variant="top"
                                    src={getImageUrl(item)}
                                    style={{ height: '200px', objectFit: 'cover' }}
                                    onError={(e) => {
                                        // If image fails to load, use fallback
                                        e.target.src = 'https://via.placeholder.com/300x200/ff6b00/white?text=' + item.name;
                                    }}
                                />
                                <Card.Body>
                                    <Card.Title className="fw-bold">{item.name}</Card.Title>
                                    <Card.Text className="text-muted small">
                                        {item.description || ''}
                                    </Card.Text>
                                    <div className="d-flex justify-content-between align-items-center">
                                        <span className="fw-bold fs-5 text-primary">R{item.price}</span>
                                        <Button
                                            variant="primary"
                                            size="sm"
                                            className="rounded-pill px-3"
                                            onClick={() => handleAddToCart(item)}
                                        >
                                            Add to Cart
                                        </Button>
                                    </div>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))}
                </Row>

                {/* Call to Action */}
                <div className="text-center py-5 mt-4">
                    <h3 className="fw-bold">Hungry for more?</h3>
                    <Button as={Link} to="/menu" variant="primary" size="lg" className="rounded-pill px-5">
                        View Full Menu
                    </Button>
                </div>
            </Container>
        </>
    );
}

export default HomePage;