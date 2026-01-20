
import React, { useState, useEffect } from 'react';
import { AppView, Product, CartItem } from './types';
import { INITIAL_PRODUCTS } from './constants';
import Navbar from './components/Navbar';
import ProductCard from './components/ProductCard';
import ChatAssistant from './components/ChatAssistant';
import Cart from './components/Cart';

const App: React.FC = () => {
  const [view, setView] = useState<AppView>(AppView.HOME);
  const [products] = useState<Product[]>(INITIAL_PRODUCTS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const updateCartQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const handleViewProduct = (product: Product) => {
    setSelectedProduct(product);
    setView(AppView.PRODUCT_DETAIL);
  };

  const renderContent = () => {
    switch (view) {
      case AppView.HOME:
        return (
          <div className="space-y-16 py-12">
            {/* Hero Section */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="relative overflow-hidden rounded-[2.5rem] bg-slate-900 text-white py-24 px-8 md:px-16">
                <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[600px] h-[600px] bg-indigo-500/20 rounded-full blur-[100px]" />
                <div className="relative z-10 max-w-2xl">
                  <h1 className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
                    Elevate Your Everyday Essentials.
                  </h1>
                  <p className="text-xl text-slate-300 mb-10 leading-relaxed">
                    Experience a curated selection of premium electronics, home decor, and apparel. Powered by AI to find your perfect match.
                  </p>
                  <div className="flex space-x-4">
                    <button 
                      onClick={() => setView(AppView.SHOP)}
                      className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-2xl font-bold transition-all transform hover:scale-105"
                    >
                      Shop Collection
                    </button>
                    <button 
                      onClick={() => setView(AppView.SHOP)}
                      className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white px-8 py-4 rounded-2xl font-bold transition-all"
                    >
                      New Arrivals
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* Featured Categories */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between items-end mb-10">
                <div>
                  <h2 className="text-3xl font-bold text-slate-900">Featured Products</h2>
                  <p className="text-slate-500 mt-2">Our most loved items this week.</p>
                </div>
                <button 
                  onClick={() => setView(AppView.SHOP)}
                  className="text-indigo-600 font-semibold hover:text-indigo-700 flex items-center group"
                >
                  View All Products
                  <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {products.slice(0, 3).map(product => (
                  <ProductCard 
                    key={product.id} 
                    product={product} 
                    onAddToCart={addToCart} 
                    onViewDetails={handleViewProduct}
                  />
                ))}
              </div>
            </section>
          </div>
        );

      case AppView.SHOP:
        return (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="mb-10 text-center max-w-2xl mx-auto">
              <h1 className="text-4xl font-extrabold text-slate-900 mb-4">Complete Catalog</h1>
              <p className="text-slate-500">Explore our full range of meticulously designed products for modern living.</p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {products.map(product => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onAddToCart={addToCart} 
                  onViewDetails={handleViewProduct}
                />
              ))}
            </div>
          </div>
        );

      case AppView.CART:
        return (
          <Cart 
            items={cart} 
            onUpdateQuantity={updateCartQuantity} 
            onRemove={removeFromCart} 
            onCheckout={() => alert('Checkout functionality is simulated!')}
            onContinueShopping={() => setView(AppView.SHOP)}
          />
        );

      case AppView.PRODUCT_DETAIL:
        if (!selectedProduct) return null;
        return (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <button 
              onClick={() => setView(AppView.SHOP)}
              className="flex items-center text-slate-500 hover:text-indigo-600 mb-8 transition-colors group"
            >
              <svg className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
              Back to Shop
            </button>

            <div className="lg:grid lg:grid-cols-2 lg:gap-16">
              <div className="relative rounded-3xl overflow-hidden aspect-square shadow-lg">
                <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full h-full object-cover" />
              </div>

              <div className="mt-10 lg:mt-0 flex flex-col justify-center">
                <span className="text-indigo-600 font-bold tracking-wider uppercase text-sm mb-2">{selectedProduct.category}</span>
                <h1 className="text-4xl font-extrabold text-slate-900 mb-4">{selectedProduct.name}</h1>
                
                <div className="flex items-center space-x-4 mb-6">
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className={`w-5 h-5 ${i < Math.floor(selectedProduct.rating) ? 'fill-current' : 'text-slate-200'}`} viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <span className="text-slate-500 font-medium">{selectedProduct.reviews} verified reviews</span>
                </div>

                <p className="text-3xl font-bold text-slate-900 mb-6">${selectedProduct.price.toFixed(2)}</p>
                <p className="text-slate-600 text-lg leading-relaxed mb-8">
                  {selectedProduct.description}
                </p>

                <div className="space-y-4">
                  <button 
                    onClick={() => addToCart(selectedProduct)}
                    className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-4 rounded-2xl font-bold text-lg shadow-xl shadow-indigo-100 transition-all flex items-center justify-center space-x-2"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                    <span>Add to Bag</span>
                  </button>
                  <p className="text-center text-sm text-slate-400">Free shipping on orders over $150</p>
                </div>

                <div className="mt-12 border-t border-slate-100 pt-8 grid grid-cols-2 gap-4">
                  <div className="flex items-center space-x-3 text-slate-600">
                    <div className="bg-indigo-50 p-2 rounded-lg text-indigo-600">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>
                    </div>
                    <span className="text-sm">Premium Materials</span>
                  </div>
                  <div className="flex items-center space-x-3 text-slate-600">
                    <div className="bg-indigo-50 p-2 rounded-lg text-indigo-600">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                    </div>
                    <span className="text-sm">2 Year Warranty</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar currentView={view} setView={setView} cartCount={cartCount} />
      
      <main className="flex-grow">
        {renderContent()}
      </main>

      <footer className="bg-white border-t border-slate-100 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="col-span-1 md:col-span-2">
              <span className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
                LUMINA LUXE
              </span>
              <p className="mt-4 text-slate-500 max-w-sm">
                Designing for the modern minimalist. High-quality products curated for style, performance, and longevity.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-slate-900 mb-4">Quick Links</h4>
              <ul className="space-y-2 text-slate-500 text-sm">
                <li><button onClick={() => setView(AppView.SHOP)} className="hover:text-indigo-600">Collection</button></li>
                <li><button className="hover:text-indigo-600">Our Story</button></li>
                <li><button className="hover:text-indigo-600">Sustainability</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-slate-900 mb-4">Support</h4>
              <ul className="space-y-2 text-slate-500 text-sm">
                <li><button className="hover:text-indigo-600">Shipping Policy</button></li>
                <li><button className="hover:text-indigo-600">Returns & Exchanges</button></li>
                <li><button className="hover:text-indigo-600">Contact Us</button></li>
              </ul>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center text-slate-400 text-xs">
            <p>&copy; 2024 Lumina Luxe. All rights reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <button className="hover:text-slate-600">Privacy Policy</button>
              <button className="hover:text-slate-600">Terms of Service</button>
            </div>
          </div>
        </div>
      </footer>

      {/* AI Assistant */}
      <ChatAssistant products={products} />
    </div>
  );
};

export default App;
