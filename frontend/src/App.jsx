import { BrowserRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { ThemeProvider } from './context/ThemeContext';
import AppRoutes from './routes/AppRoutes';

export default function App() {
 return (
 <BrowserRouter>
 <ThemeProvider>
 <AuthProvider>
 <CartProvider>
 <AppRoutes />
 <Toaster 
 position="bottom-right"
 toastOptions={{
 className: ' ',
 duration: 3000,
 }}
 />
 </CartProvider>
 </AuthProvider>
 </ThemeProvider>
 </BrowserRouter>
 );
}
