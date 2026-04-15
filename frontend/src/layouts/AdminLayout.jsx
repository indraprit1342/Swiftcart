import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { 
 LayoutDashboard, 
 Package, 
 ShoppingBag, 
 Users, 
 Layers, 
 BarChart3, 
 MessageSquare, 
 UserCircle, 
 LogOut,
 Bell,
 Search,
 Menu,
 X
} from 'lucide-react';
import SearchBar from '../components/SearchBar';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

const AdminLayout = ({ children }) => {
 const { user, logout } = useAuth();
 const { theme } = useTheme();
 const navigate = useNavigate();
 const [isSidebarOpen, setIsSidebarOpen] = React.useState(true);

 const navItems = [
 { icon: LayoutDashboard, label: 'Dashboard', path: '/admin' },
 { icon: Package, label: 'Products', path: '/admin/products' },
 { icon: Layers, label: 'Inventory', path: '/admin/inventory' },
 { icon: ShoppingBag, label: 'Orders', path: '/admin/orders' },
 { icon: Users, label: 'Users', path: '/admin/users' },
 { icon: Layers, label: 'Categories', path: '/admin/categories' },
 { icon: BarChart3, label: 'Sales Report', path: '/admin/reports' },
 { icon: MessageSquare, label: 'Messages', path: '/admin/messages' },
 { icon: MessageSquare, label: 'Reviews', path: '/admin/reviews' },
 { icon: LayoutDashboard, label: 'Coupons', path: '/admin/coupons' },
 { icon: Bell, label: 'Subscribers', path: '/admin/subscribers' },
 { icon: LayoutDashboard, label: 'Tickets', path: '/admin/tickets' },
 { icon: LayoutDashboard, label: 'Logs', path: '/admin/logs' },
 { icon: LayoutDashboard, label: 'SEO', path: '/admin/seo' },
 { icon: UserCircle, label: 'Profile', path: '/admin/profile' },
 { icon: LayoutDashboard, label: 'Settings', path: '/admin/settings' },
 ];

 return (
 <div className="min-h-screen flex bg-slate-50">
 {/* Sidebar */}
 <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-slate-200 transition-transform duration-300 transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 lg:static lg:inset-0`}>
 <div className="h-full flex flex-col">
 <div className="p-6 flex items-center justify-between">
 <Link to="/" className="flex items-center space-x-2">
 <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
 <span className="text-white font-bold text-xl">S</span>
 </div>
 <span className="font-bold text-xl tracking-tight">SwiftCart Admin</span>
 </Link>
 <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden p-1">
 <X size={20} />
 </button>
 </div>

 <nav className="flex-grow px-4 space-y-1 overflow-y-auto">
 {navItems.map((item) => (
 <NavLink
 key={item.path}
 to={item.path}
 end={item.path === '/admin'}
 className={({ isActive }) => `flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
 isActive 
 ? 'bg-primary text-white shadow-md' 
 : 'text-secondary hover:bg-slate-100'
 }`}
 >
 <item.icon size={20} />
 <span>{item.label}</span>
 </NavLink>
 ))}
 </nav>

 <div className="p-4 border-t border-slate-200">
 <button 
 onClick={() => { logout(); navigate('/login'); }}
 className="flex items-center space-x-3 w-full px-4 py-3 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 transition-colors"
 >
 <LogOut size={20} />
 <span>Logout</span>
 </button>
 </div>
 </div>
 </aside>

 {/* Main Content */}
 <div className="flex-grow flex flex-col min-w-0">
 {/* Header */}
 <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 lg:px-8 sticky top-0 z-40">
 <div className="flex items-center flex-1">
 <button onClick={() => setIsSidebarOpen(true)} className="lg:hidden p-2 mr-4">
 <Menu size={24} />
 </button>
 <div className="hidden md:block w-full max-w-md">
 <SearchBar isAdmin placeholder="Search admin panel..." />
 </div>
 </div>

 <div className="flex items-center space-x-4">
 <button className="p-2 text-secondary hover:bg-slate-100 rounded-full relative">
 <Bell size={20} />
 <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
 </button>
 <div className="flex items-center space-x-3 pl-4 border-l border-slate-200">
 <div className="text-right hidden sm:block">
 <p className="text-sm font-bold">{user?.name}</p>
 <p className="text-xs text-secondary">Administrator</p>
 </div>
 <img src={user?.avatar} alt={user?.name} className="w-10 h-10 rounded-full border-2 border-primary/20" />
 </div>
 </div>
 </header>

 <main className="p-4 lg:p-8">
 {children}
 </main>
 </div>
 </div>
 );
};

export default AdminLayout;
