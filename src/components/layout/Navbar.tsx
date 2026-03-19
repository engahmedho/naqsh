import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Sparkles, 
  Menu, 
  X, 
  ShoppingCart, 
  User, 
  MapPin, 
  Store, 
  LogOut,
  ChevronDown,
  LayoutDashboard
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

interface NavItem {
  label: string;
  href: string;
  icon: React.ElementType;
  adminOnly?: boolean;
}

const navItems: NavItem[] = [
  { label: 'الرئيسية', href: '/', icon: Sparkles },
  { label: 'السوق', href: '/marketplace', icon: Store },
  { label: 'المواقع التراثية', href: '/heritage', icon: MapPin },
];

const adminNavItems: NavItem[] = [
  { label: 'لوحة التحكم', href: '/admin', icon: LayoutDashboard, adminOnly: true },
];

const Navbar: React.FC = () => {
  const { state, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  const isActive = (path: string) => location.pathname === path;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const allNavItems = state.user?.role === 'admin' 
    ? [...navItems, ...adminNavItems]
    : navItems;

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-[#E9DACB]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-[#8B5A2B] to-[#6B4423] rounded-xl flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-gradient-gold hidden sm:block">
              نقش
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {allNavItems.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive(item.href)
                    ? 'bg-[#8B5A2B] text-white'
                    : 'text-[#1F2937] hover:bg-[#E9DACB]'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center gap-2">
            {/* Cart Button */}
            {state.isAuthenticated && state.user?.role === 'user' && (
              <button className="p-2 rounded-lg hover:bg-[#E9DACB] transition-colors relative">
                <ShoppingCart className="w-5 h-5 text-[#1F2937]" />
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#8B5A2B] text-white text-xs rounded-full flex items-center justify-center">
                  0
                </span>
              </button>
            )}

            {/* User Menu */}
            {state.isAuthenticated ? (
              <div className="relative">
                <button
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="flex items-center gap-2 p-2 rounded-lg hover:bg-[#E9DACB] transition-colors"
                >
                  <div className="w-8 h-8 bg-gradient-to-br from-[#8B5A2B] to-[#6B4423] rounded-full flex items-center justify-center">
                    {state.user?.avatar ? (
                      <img 
                        src={state.user.avatar} 
                        alt={state.user.name}
                        className="w-full h-full rounded-full object-cover"
                      />
                    ) : (
                      <User className="w-4 h-4 text-white" />
                    )}
                  </div>
                  <span className="hidden sm:block text-sm font-medium text-[#1F2937]">
                    {state.user?.name.split(' ')[0]}
                  </span>
                  <ChevronDown className="w-4 h-4 text-gray-400" />
                </button>

                {/* Dropdown Menu */}
                <AnimatePresence>
                  {isUserMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute left-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-[#E9DACB] py-2"
                    >
                      <div className="px-4 py-2 border-b border-[#E9DACB]">
                        <p className="text-sm font-medium text-[#1F2937]">{state.user?.name}</p>
                        <p className="text-xs text-gray-500">{state.user?.email}</p>
                      </div>
                      <button
                        onClick={handleLogout}
                        className="w-full px-4 py-2 text-right text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                      >
                        <LogOut className="w-4 h-4" />
                        تسجيل الخروج
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link
                to="/login"
                className="nash-btn-primary text-sm py-2 px-4"
              >
                تسجيل الدخول
              </Link>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-[#E9DACB] transition-colors"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6 text-[#1F2937]" />
              ) : (
                <Menu className="w-6 h-6 text-[#1F2937]" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-[#E9DACB]"
          >
            <div className="px-4 py-4 space-y-2">
              {allNavItems.map((item) => (
                <Link
                  key={item.href}
                  to={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                    isActive(item.href)
                      ? 'bg-[#8B5A2B] text-white'
                      : 'text-[#1F2937] hover:bg-[#E9DACB]'
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  {item.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
