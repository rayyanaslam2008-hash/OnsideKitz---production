
import React, { useState, useCallback, useEffect } from 'react';
import { ShopifyKit, ShopifyKitVariant, CartItem } from './types';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { AboutPage } from './components/AboutPage';
import { SoccerEffects } from './components/SoccerEffects';
import { SizeSelectionModal } from './components/SizeSelectionModal';
import { CartSidebar } from './components/CartSidebar';
import { fetchKitsFromShopify, createShopifyCheckoutWithCart } from './services/shopifyService';

type Page = 'home' | 'about' | 'help' | 'contact';

const PlaceholderPage: React.FC<{title: string, message: string}> = ({title, message}) => (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="max-w-5xl mx-auto bg-white/95 backdrop-blur-sm p-8 md:p-12 rounded-xl shadow-lg text-center">
            <h1 className="text-5xl font-heading tracking-wider text-gray-900 sm:text-6xl">
                {title}
            </h1>
            <div className="w-24 h-1 bg-brand-gold my-4 mx-auto"></div>
            <p className="mt-6 text-xl text-gray-600 font-body max-w-2xl mx-auto">
                {message}
            </p>
        </div>
    </div>
);


const App: React.FC = () => {
    const [currentPage, setCurrentPage] = useState<Page>('home');
    const [kits, setKits] = useState<ShopifyKit[]>([]);
    const [selectedKit, setSelectedKit] = useState<ShopifyKit | null>(null);
    const [cart, setCart] = useState<CartItem[]>([]);

    // Modal states
    const [isSizeModalOpen, setIsSizeModalOpen] = useState<boolean>(false);
    const [isCartOpen, setIsCartOpen] = useState<boolean>(false);

    // Processing states
    const [isLoadingKits, setIsLoadingKits] = useState<boolean>(true);
    const [kitError, setKitError] = useState<string | null>(null);
    const [isProcessing, setIsProcessing] = useState<boolean>(false);
    const [processingError, setProcessingError] = useState<string | null>(null);

    // Load cart from localStorage on initial render
    useEffect(() => {
        try {
            const storedCart = localStorage.getItem('onsidekitz_cart');
            if (storedCart) {
                setCart(JSON.parse(storedCart));
            }
        } catch (error) {
            console.error("Failed to load cart from localStorage", error);
        }
    }, []);

    // Persist cart to localStorage whenever it changes
    useEffect(() => {
        try {
            localStorage.setItem('onsidekitz_cart', JSON.stringify(cart));
        } catch (error) {
            console.error("Failed to save cart to localStorage", error);
        }
    }, [cart]);


    useEffect(() => {
        const loadKits = async () => {
            try {
                const fetchedKits = await fetchKitsFromShopify();
                setKits(fetchedKits);
            } catch (error) {
                console.error("Failed to fetch kits from Shopify:", error);
                const errorMessage = error instanceof Error ? error.message : "Could not load kits. Please try again later.";
                if (errorMessage.includes('Failed to fetch') || errorMessage.includes('NetworkError')) {
                    setKitError("Could not connect to the Shopify store. Please check your internet connection and the store URL.");
                } else {
                    setKitError(errorMessage);
                }
            } finally {
                setIsLoadingKits(false);
            }
        };
        loadKits();
    }, []);

    const handleSelectKit = useCallback((kit: ShopifyKit) => {
        setSelectedKit(kit);
        setIsSizeModalOpen(true);
        setProcessingError(null); 
    }, []);
    
    const handleCloseModals = useCallback(() => {
        setSelectedKit(null);
        setIsSizeModalOpen(false);
        setProcessingError(null);
    }, []);

    const handleAddToCart = useCallback((kit: ShopifyKit, variant: ShopifyKitVariant) => {
        setIsProcessing(true);
        setCart(prevCart => {
            const existingItem = prevCart.find(item => item.variant.id === variant.id);
            if (existingItem) {
                return prevCart.map(item => 
                    item.variant.id === variant.id 
                        ? { ...item, quantity: item.quantity + 1 } 
                        : item
                );
            }
            return [...prevCart, { kit, variant, quantity: 1 }];
        });
        
        setTimeout(() => {
            handleCloseModals();
            setIsProcessing(false);
            setIsCartOpen(true);
        }, 500); // Short delay to show processing state
    }, [handleCloseModals]);

    const handleRemoveFromCart = useCallback((variantId: string) => {
        setCart(prevCart => prevCart.filter(item => item.variant.id !== variantId));
    }, []);

    const handleUpdateQuantity = useCallback((variantId: string, newQuantity: number) => {
        if (newQuantity <= 0) {
            handleRemoveFromCart(variantId);
            return;
        }
        setCart(prevCart => prevCart.map(item => 
            item.variant.id === variantId 
                ? { ...item, quantity: newQuantity }
                : item
        ));
    }, [handleRemoveFromCart]);

    const handleCheckout = useCallback(async () => {
        if (cart.length === 0) return;

        setIsProcessing(true);
        setProcessingError(null);

        try {
            const checkoutUrl = await createShopifyCheckoutWithCart(cart);
            window.open(checkoutUrl, '_blank', 'noopener,noreferrer');
            setIsCartOpen(false);
        } catch (error) {
            console.error("Failed to create Shopify checkout:", error);
            const errorMessage = error instanceof Error ? error.message : "Could not create checkout link. Please try again.";
            setProcessingError(errorMessage);
        } finally {
            setIsProcessing(false);
        }
    }, [cart]);
    
    const handleNavigate = useCallback((page: Page) => {
        setCurrentPage(page);
    }, []);

    const renderPage = () => {
        switch(currentPage) {
            case 'home':
                return (
                    <HomePage 
                        kits={kits} 
                        onSelectKit={handleSelectKit}
                        isLoading={isLoadingKits}
                        error={kitError}
                    />
                );
            case 'about':
                return <AboutPage />;
            case 'help':
                return <PlaceholderPage title="Help" message="This page is coming soon! For assistance, please contact us." />;
            case 'contact':
                return <PlaceholderPage title="Contact Us" message="For all inquiries, please reach out to us on Instagram @OnsideKitz or email us." />;
            default:
                return (
                     <HomePage 
                        kits={kits} 
                        onSelectKit={handleSelectKit}
                        isLoading={isLoadingKits}
                        error={kitError}
                    />
                );
        }
    }

    const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0);

    return (
        <div className="min-h-screen text-gray-900 font-body flex flex-col relative">
            <SoccerEffects />
            <Header 
                onNavigate={handleNavigate} 
                currentPage={currentPage} 
                cartItemCount={cartItemCount}
                onCartClick={() => setIsCartOpen(true)}
            />

            <main className="flex-grow">
                {renderPage()}
            </main>
            
            <Footer onNavigate={handleNavigate} />

            {isSizeModalOpen && selectedKit && (
                <SizeSelectionModal
                    kit={selectedKit}
                    onClose={handleCloseModals}
                    onAddToCart={handleAddToCart}
                    isProcessing={isProcessing}
                    error={processingError}
                />
            )}
            
            <CartSidebar 
                isOpen={isCartOpen}
                onClose={() => setIsCartOpen(false)}
                items={cart}
                onRemove={handleRemoveFromCart}
                onUpdateQuantity={handleUpdateQuantity}
                onCheckout={handleCheckout}
                isProcessing={isProcessing}
                error={processingError}
            />
        </div>
    );
};

export default App;
