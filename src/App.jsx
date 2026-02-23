import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/home/Hero';
import { SocialProof } from './components/home/SocialProof';
import { Features } from './components/home/Features';
import { Integration } from './components/home/Integration';
import { Contact } from './components/home/Contact';
import { CallToAction } from './components/home/CallToAction';
import { useParticleSystem } from './hooks/useParticleSystem';
import { ChatProvider } from './context/ChatContext';
import { ChatWidget } from './components/chat/ChatWidget';

function Layout({ children }) {
  const particles = useParticleSystem(50);

  return (
    <>
      {/* Sistema de Partículas y Fondo */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0 overflow-hidden">
        {particles.map(p => (
          <div
            key={p.id}
            className="absolute bg-primary-500/60 rounded-full blur-[2px] animate-float-particle"
            style={{
              width: p.size,
              height: p.size,
              left: p.left,
              top: p.top,
              animationDelay: p.animationDelay,
              animationDuration: p.animationDuration
            }}
          />
        ))}
      </div>
      <div className="fixed top-[-20vh] left-1/2 -translate-x-1/2 w-screen h-[60vh] bg-[radial-gradient(ellipse_at_top,rgba(59,130,246,0.1)_0%,transparent_50%)] z-[-2] pointer-events-none" />

      <Navbar />

      <main className="relative z-10 w-full">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
          {children}
        </div>
      </main>

      <Footer />
      <ChatWidget />
    </>
  );
}

export default function App() {
  return (
    <ChatProvider>
      <Layout>
        <Hero />
        <SocialProof />
        <Features />
        <Integration />
        <Contact />
        <CallToAction />
      </Layout>
    </ChatProvider>
  );
}