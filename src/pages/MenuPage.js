import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Card, Button, Form, Spinner, Pagination } from 'react-bootstrap';
import { useSearchParams } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import api from '../services/api';

function MenuPage() {
    const [searchParams, setSearchParams] = useSearchParams();
    const { addToCart } = useCart();

    const [menuItems, setMenuItems] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [pagination, setPagination] = useState({
        totalElements: 0,
        totalPages: 0,
        number: 0,
        size: 6,
        first: true,
        last: false
    });

    const [filters, setFilters] = useState({
        categoryId: searchParams.get('category') || '',
        search: '',
        page: 0,
        size: 6,
        sort: 'name,asc'
    });

    useEffect(() => {
        fetchCategories();
        fetchMenuItems();
    }, [filters]);

    const fetchCategories = () => {
        api.get('/api/categories')
            .then(res => setCategories(res.data.data || []))
            .catch(err => console.error('Error fetching categories:', err));
    };

    const fetchMenuItems = () => {
        setLoading(true);
        const params = new URLSearchParams();
        if (filters.categoryId) params.append('categoryId', filters.categoryId);
        if (filters.search) params.append('search', filters.search);
        params.append('page', filters.page);
        params.append('size', filters.size);
        if (filters.sort) params.append('sort', filters.sort);

        api.get(`/api/menu?${params.toString()}`)
            .then(res => {
                const data = res.data.data;
                setMenuItems(data.content || []);
                setPagination({
                    totalElements: data.totalElements || 0,
                    totalPages: data.totalPages || 0,
                    number: data.number || 0,
                    size: data.size || 6,
                    first: data.first || true,
                    last: data.last || false
                });
                setLoading(false);
            })
            .catch(err => {
                setError('Failed to load menu items');
                setLoading(false);
            });
    };

    const handleAddToCart = (item) => {
        addToCart({
            id: item.id,
            name: item.name,
            price: item.price,
            imageUrl: item.imageUrl
        });
        alert(`${item.name} added to cart!`);
    };

    const handlePageChange = (page) => {
        setFilters({ ...filters, page });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const getImageUrl = (item) => {
        // If item has a valid imageUrl, use it
        if (item.imageUrl && item.imageUrl !== 'https://placehold.co/300') {
            return item.imageUrl;
        }

        // Fallback by name (guaranteed working)
        const fallbacks = {
            'Cheese Burger': 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&h=200&fit=crop',
            'Chicken Burger': 'https://images.unsplash.com/photo-1553979459-d2229ba743bb?w=300&h=200&fit=crop',
            'Veggie Burger': 'https://images.unsplash.com/photo-1525059696034-4967a8e1dca2?w=300&h=200&fit=crop',
            'Chicken Wrap': 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=300&h=200&fit=crop',
            'Pepperoni Pizza': 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=300&h=200&fit=crop',
            'Margherita Pizza': 'https://images.unsplash.com/photo-1574071318508-1cd2b5aec51a?w=300&h=200&fit=crop',
            'BBQ Chicken Pizza': 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=300&h=200&fit=crop',
            'Veggie Pizza': 'https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=300&h=200&fit=crop',
            'Coke': 'https://images.unsplash.com/photo-1583258292688-d0213dc5a3a8?w=300&h=200&fit=crop',
            'Sprite': 'https://images.unsplash.com/photo-1625772299848-391b6a87d7b3?w=300&h=200&fit=crop',
            'Orange Juice': 'https://images.unsplash.com/photo-1613478223719-2ab802602423?w=300&h=200&fit=crop',
            'Milkshake': 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=300&h=200&fit=crop'
        };

        return fallbacks[item.name] || 'https://via.placeholder.com/300x200/ff6b00/white?text=' + item.name;
    };

    const getCategoryName = (id) => {
        const cat = categories.find(c => c.id === id);
        return cat ? cat.name : 'Unknown';
    };

    if (loading) {
        return (
            <Container className="py-5 text-center">
                <Spinner animation="border" variant="primary" />
                <p className="mt-3">Loading delicious menu items...</p>
            </Container>
        );
    }

    if (error) {
        return (
            <Container className="py-5 text-center">
                <p className="text-danger">{error}</p>
                <Button onClick={fetchMenuItems}>Try Again</Button>
            </Container>
        );
    }

    return (
        <Container className="py-5">
            <h1 className="fw-bold mb-4">Our Menu</h1>
            <p className="text-muted mb-4">Browse all our delicious food items</p>

            {/* Filters */}
            <Row className="mb-4">
                <Col md={4}>
                    <Form.Select
                        value={filters.categoryId}
                        onChange={(e) => setFilters({ ...filters, categoryId: e.target.value, page: 0 })}
                    >
                        <option value="">All Categories</option>
                        {categories.map(cat => (
                            <option key={cat.id} value={cat.id}>{cat.name}</option>
                        ))}
                    </Form.Select>
                </Col>
                <Col md={5}>
                    <Form.Control
                        type="text"
                        placeholder="Search menu items..."
                        value={filters.search}
                        onChange={(e) => setFilters({ ...filters, search: e.target.value, page: 0 })}
                    />
                </Col>
                <Col md={3}>
                    <Form.Select
                        value={filters.sort}
                        onChange={(e) => setFilters({ ...filters, sort: e.target.value })}
                    >
                        <option value="name,asc">Name (A-Z)</option>
                        <option value="name,desc">Name (Z-A)</option>
                        <option value="price,asc">Price (Low-High)</option>
                        <option value="price,desc">Price (High-Low)</option>
                    </Form.Select>
                </Col>
            </Row>

            {/* Results Count */}
            <p className="text-muted mb-4">
                Showing {menuItems.length} of {pagination.totalElements} items
            </p>

            {/* Menu Items Grid */}
            {menuItems.length === 0 ? (
                <div className="text-center py-5">
                    <h4>No items found</h4>
                    <p className="text-muted">Try adjusting your filters or search terms.</p>
                </div>
            ) : (
                <Row>
                    {menuItems.map(item => (
                        <Col key={item.id} md={4} sm={6} className="mb-4">
                            <Card className="h-100 border-0 shadow-sm">
                                <Card.Img
                                    variant="top"
                                    src={getImageUrl(item)}
                                    style={{ height: '220px', objectFit: 'cover' }}
                                    onError={(e) => {
                                        e.target.src = 'https://via.placeholder.com/300x220/ff6b00/white?text=' + item.name;
                                    }}
                                />
                                <Card.Body>
                                    <div className="mb-1">
                                        <span className="badge bg-primary">{getCategoryName(item.categoryId)}</span>
                                    </div>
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
            )}

            {/* Pagination */}
            {pagination.totalPages > 1 && (
                <div className="d-flex justify-content-center mt-4">
                    <Pagination>
                        <Pagination.First
                            disabled={pagination.first}
                            onClick={() => handlePageChange(0)}
                        />
                        <Pagination.Prev
                            disabled={pagination.first}
                            onClick={() => handlePageChange(pagination.number - 1)}
                        />
                        {[...Array(Math.min(pagination.totalPages, 7))].map((_, i) => {
                            let pageNum = i;
                            if (pagination.totalPages > 7) {
                                if (pagination.number > 3) {
                                    pageNum = pagination.number - 3 + i;
                                }
                                if (pageNum >= pagination.totalPages) {
                                    pageNum = pagination.totalPages - 1;
                                }
                            }
                            return (
                                <Pagination.Item
                                    key={pageNum}
                                    active={pageNum === pagination.number}
                                    onClick={() => handlePageChange(pageNum)}
                                >
                                    {pageNum + 1}
                                </Pagination.Item>
                            );
                        })}
                        <Pagination.Next
                            disabled={pagination.last}
                            onClick={() => handlePageChange(pagination.number + 1)}
                        />
                        <Pagination.Last
                            disabled={pagination.last}
                            onClick={() => handlePageChange(pagination.totalPages - 1)}
                        />
                    </Pagination>
                </div>
            )}

            {/* Items count summary */}
            <div className="text-center text-muted mt-3">
                <small>
                    Page {pagination.number + 1} of {pagination.totalPages} |
                    {pagination.totalElements} items total
                </small>
            </div>
        </Container>
    );
}

export default MenuPage;