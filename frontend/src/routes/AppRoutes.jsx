import React from 'react';
import { Routes, Route, Navigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ClientLayout from '../layouts/ClientLayout';
import AdminLayout from '../layouts/AdminLayout';

// Client Pages
import Home from '../pages/client/Home';
import ProductListing from '../pages/client/ProductListing';
import ProductDetails from '../pages/client/ProductDetails';
import Cart from '../pages/client/Cart';
import Checkout from '../pages/client/Checkout';
import Login from '../pages/client/Login';
import Register from '../pages/client/Register';
import Profile from '../pages/client/Profile';
import Wishlist from '../pages/client/Wishlist';
import Contact from '../pages/client/Contact';
import FAQ from '../pages/client/FAQ';
import About from '../pages/client/About';
import OrderTracking from '../pages/client/OrderTracking';
import Reviews from '../pages/client/Reviews';
import { PrivacyPolicy, TermsOfService, ShippingPolicy, ReturnPolicy } from '../pages/client/Policies';

// Admin Pages
import AdminDashboard from '../pages/admin/AdminDashboard';
import ManageProducts from '../pages/admin/ManageProducts';
import ProductForm from '../pages/admin/ProductForm';
import ManageOrders from '../pages/admin/ManageOrders';
import ManageUsers from '../pages/admin/ManageUsers';
import ManageCategories from '../pages/admin/ManageCategories';
import SalesReport from '../pages/admin/SalesReport';
import AdminMessages from '../pages/admin/AdminMessages';
import AdminProfile from '../pages/admin/AdminProfile';
import InventoryManagement from '../pages/admin/InventoryManagement';
import CouponManagement from '../pages/admin/CouponManagement';
import ReviewManagement from '../pages/admin/ReviewManagement';
import SystemSettings from '../pages/admin/SystemSettings';
import ActivityLogs from '../pages/admin/ActivityLogs';
import NewsletterSubscribers from '../pages/admin/NewsletterSubscribers';
import SupportTickets from '../pages/admin/SupportTickets';
import SEOSettings from '../pages/admin/SEOSettings';

const ProtectedRoute = ({ children, adminOnly = false }) => {
 const { isAuthenticated, isAdmin } = useAuth();
 
 if (!isAuthenticated) return <Navigate to="/login" />;
 if (adminOnly && !isAdmin) return <Navigate to="/" />;
 
 return <>{children}</>;
};

const NotFound = () => (
 <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
 <h1 className="text-9xl font-bold text-primary/10">404</h1>
 <h2 className="text-3xl font-bold -mt-12 mb-4">Page Not Found</h2>
 <p className="text-secondary mb-8 max-w-md">The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.</p>
 <Link to="/" className="btn-primary">Go Home</Link>
 </div>
);

const AppRoutes = () => {
 return (
 <Routes>
 {/* Client Routes */}
 <Route path="/" element={<ClientLayout><Home /></ClientLayout>} />
 <Route path="/products" element={<ClientLayout><ProductListing /></ClientLayout>} />
 <Route path="/products/:id" element={<ClientLayout><ProductDetails /></ClientLayout>} />
 <Route path="/cart" element={<ClientLayout><Cart /></ClientLayout>} />
 <Route path="/checkout" element={<ClientLayout><Checkout /></ClientLayout>} />
 <Route path="/login" element={<Login />} />
 <Route path="/register" element={<Register />} />
 <Route path="/profile" element={<ProtectedRoute><ClientLayout><Profile /></ClientLayout></ProtectedRoute>} />
 <Route path="/wishlist" element={<ClientLayout><Wishlist /></ClientLayout>} />
 <Route path="/contact" element={<ClientLayout><Contact /></ClientLayout>} />
 <Route path="/faq" element={<ClientLayout><FAQ /></ClientLayout>} />
 <Route path="/about" element={<ClientLayout><About /></ClientLayout>} />
 <Route path="/track-order" element={<ClientLayout><OrderTracking /></ClientLayout>} />
 <Route path="/reviews" element={<ClientLayout><Reviews /></ClientLayout>} />
 <Route path="/privacy" element={<ClientLayout><PrivacyPolicy /></ClientLayout>} />
 <Route path="/terms" element={<ClientLayout><TermsOfService /></ClientLayout>} />
 <Route path="/shipping" element={<ClientLayout><ShippingPolicy /></ClientLayout>} />
 <Route path="/returns" element={<ClientLayout><ReturnPolicy /></ClientLayout>} />

 {/* Admin Routes */}
 <Route path="/admin" element={<ProtectedRoute adminOnly><AdminLayout><AdminDashboard /></AdminLayout></ProtectedRoute>} />
 <Route path="/admin/products" element={<ProtectedRoute adminOnly><AdminLayout><ManageProducts /></AdminLayout></ProtectedRoute>} />
 <Route path="/admin/products/add" element={<ProtectedRoute adminOnly><AdminLayout><ProductForm /></AdminLayout></ProtectedRoute>} />
 <Route path="/admin/products/edit/:id" element={<ProtectedRoute adminOnly><AdminLayout><ProductForm /></AdminLayout></ProtectedRoute>} />
 <Route path="/admin/orders" element={<ProtectedRoute adminOnly><AdminLayout><ManageOrders /></AdminLayout></ProtectedRoute>} />
 <Route path="/admin/users" element={<ProtectedRoute adminOnly><AdminLayout><ManageUsers /></AdminLayout></ProtectedRoute>} />
 <Route path="/admin/categories" element={<ProtectedRoute adminOnly><AdminLayout><ManageCategories /></AdminLayout></ProtectedRoute>} />
 <Route path="/admin/reports" element={<ProtectedRoute adminOnly><AdminLayout><SalesReport /></AdminLayout></ProtectedRoute>} />
 <Route path="/admin/messages" element={<ProtectedRoute adminOnly><AdminLayout><AdminMessages /></AdminLayout></ProtectedRoute>} />
 <Route path="/admin/profile" element={<ProtectedRoute adminOnly><AdminLayout><AdminProfile /></AdminLayout></ProtectedRoute>} />
 <Route path="/admin/inventory" element={<ProtectedRoute adminOnly><AdminLayout><InventoryManagement /></AdminLayout></ProtectedRoute>} />
 <Route path="/admin/coupons" element={<ProtectedRoute adminOnly><AdminLayout><CouponManagement /></AdminLayout></ProtectedRoute>} />
 <Route path="/admin/reviews" element={<ProtectedRoute adminOnly><AdminLayout><ReviewManagement /></AdminLayout></ProtectedRoute>} />
 <Route path="/admin/settings" element={<ProtectedRoute adminOnly><AdminLayout><SystemSettings /></AdminLayout></ProtectedRoute>} />
 <Route path="/admin/logs" element={<ProtectedRoute adminOnly><AdminLayout><ActivityLogs /></AdminLayout></ProtectedRoute>} />
 <Route path="/admin/subscribers" element={<ProtectedRoute adminOnly><AdminLayout><NewsletterSubscribers /></AdminLayout></ProtectedRoute>} />
 <Route path="/admin/tickets" element={<ProtectedRoute adminOnly><AdminLayout><SupportTickets /></AdminLayout></ProtectedRoute>} />
 <Route path="/admin/seo" element={<ProtectedRoute adminOnly><AdminLayout><SEOSettings /></AdminLayout></ProtectedRoute>} />

 <Route path="*" element={<ClientLayout><NotFound /></ClientLayout>} />
 </Routes>
 );
};

export default AppRoutes;
