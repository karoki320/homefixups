import { Toaster } from 'react-hot-toast'
import { CartProvider } from '@/context/CartContext'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import MobileBottomNav from '@/components/layout/MobileBottomNav'

export default function StoreLayout({ children }: { children: React.ReactNode }) {
  return (
    <CartProvider>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        {/* Extra bottom padding on mobile so content isn't hidden behind bottom nav */}
        <main className="flex-1 pb-16 lg:pb-0">{children}</main>
        <div className="pb-16 lg:pb-0">
          <Footer />
        </div>
        <MobileBottomNav />
      </div>
      <Toaster
        position="top-center"
        toastOptions={{
          style: { background: '#1a1a1a', color: '#fff', border: '1px solid #2a2a2a' },
          success: { iconTheme: { primary: '#00c896', secondary: '#0a0a0a' } },
        }}
      />
    </CartProvider>
  )
}
