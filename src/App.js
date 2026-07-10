import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Container } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

// Theme Provider
import { ThemeProvider } from './context/ThemeContext';

// Layout Components
import Navbar from './components/layout/Navbar';

// Cart Context
import { CartProvider } from './context/CartContext';

// Pages
import HomePage from './pages/HomePage';
import MenuPage from './pages/MenuPage';
import CartPage from './pages/CartPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ProfilePage from './pages/ProfilePage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import NotFoundPage from './pages/NotFoundPage';
import OrdersPage from './pages/OrdersPage';
import CheckoutPage from './pages/CheckoutPage';
import LanguagePage from './pages/LanguagePage';
import SupportPage from './pages/SupportPage';

// Admin Pages
import AdminDashboard from './pages/AdminDashboard';
import AdminCategories from './pages/AdminCategories';
import AdminMenu from './pages/AdminMenu';
import AdminUsers from './pages/AdminUsers';
import AdminOrders from './pages/AdminOrders';
import {FaHeart} from "react-icons/fa";
import ForgotPasswordPage from "./pages/ForgotPasswordPage";
import ResetPasswordPage from "./pages/ResetPasswordPage";

function App() {
    return (
        <ThemeProvider>
            <CartProvider>
                <Router>
                    <div className="App">
                        <Navbar />
                        <main>
                            <Routes>
                                <Route path="/" element={<HomePage />} />
                                <Route path="/menu" element={<MenuPage />} />
                                <Route path="/cart" element={<CartPage />} />
                                <Route path="/login" element={<LoginPage />} />
                                <Route path="/register" element={<RegisterPage />} />
                                <Route path="/profile" element={<ProfilePage />} />
                                <Route path="/about" element={<AboutPage />} />
                                <Route path="/contact" element={<ContactPage />} />
                                <Route path="/orders" element={<OrdersPage />} />
                                <Route path="/checkout" element={<CheckoutPage />} />
                                <Route path="/language" element={<LanguagePage />} />
                                <Route path="/support" element={<SupportPage />} />
                                <Route path="/forgot-password" element={<ForgotPasswordPage />} />
                                <Route path="/reset-password" element={<ResetPasswordPage />} />
                                <Route path="/payment/success" element={<PaymentSuccess />} />
                                <Route path="/payment/cancel" element={<PaymentCancel />} />
                                <Route path="/payment/success" element={<PaymentSuccess />} />
                                <Route path="/payment/cancel" element={<PaymentCancel />} />

                                {/* Admin Routes */}
                                <Route path="/admin" element={<AdminDashboard />} />
                                <Route path="/admin/categories" element={<AdminCategories />} />
                                <Route path="/admin/menu" element={<AdminMenu />} />
                                <Route path="/admin/users" element={<AdminUsers />} />
                                <Route path="/admin/orders" element={<AdminOrders />} />

                                <Route path="*" element={<NotFoundPage />} />
                            </Routes>
                        </main>
                        <footer className="py-4 mt-5" style={{ backgroundColor: 'var(--footer-bg)', color: 'var(--footer-text)' }}>
                            <Container className="text-center">
                                <p className="mb-0">© 2026 FoodOrder. All rights reserved.</p>
                                <p className="text-muted small mb-0" style={{ opacity: 0.7 }}>
                                    Made with <FaHeart className="text-danger" size={14} /> for food lovers
                                </p>
                            </Container>
                        </footer>
                    </div>
                </Router>
            </CartProvider>
        </ThemeProvider>
    );
}

export default App;