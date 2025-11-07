import { useScroll } from '@react-three/drei'
import { useEffect, useState, useRef } from 'react'

export default function Overlay() {
  return (
    <div className="w-full" style={{ position: 'relative' }}>
      <Hero />
      <Features />
      <Technology />
      <UseCases />
      <Footer />
    </div>
  )
}

function Hero() {
  return (
    <section className="h-screen w-full flex items-center justify-center px-6 relative">
      <div className="w-full max-w-5xl mx-auto text-center relative z-10">
        <div className="inline-block px-4 py-2 bg-primary-500/10 border border-primary-500/30 rounded-full text-primary-400 text-sm font-medium mb-6">
          ZK-Powered Data Authenticity
        </div>
        
        <h1 className="text-6xl md:text-8xl font-bold text-white mb-6 leading-tight tracking-tight">
          Fight Deepfakes with
          <br />
          <span className="bg-gradient-to-r from-primary-500 via-purple-500 to-pink-500 bg-clip-text text-transparent animate-gradient">
            Zero-Knowledge Proofs
          </span>
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed">
          High-volume proof-of-origin service that ensures data provenance. 
          <br />
          Generate ZKPs that verify <span className="text-gray-300 font-medium">"this data was created by this source at this time."</span>
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="px-8 py-4 bg-gradient-to-r from-primary-500 to-purple-600 text-white rounded-lg font-medium text-lg hover:shadow-2xl hover:shadow-primary-500/50 hover:scale-105 active:scale-95 transition-all duration-200">
            Start Integration
          </button>
          <button className="px-8 py-4 bg-white/5 backdrop-blur-sm border border-white/10 text-white rounded-lg font-medium text-lg hover:bg-white/10 hover:border-white/20 hover:scale-105 active:scale-95 transition-all duration-200">
            View Documentation
          </button>
        </div>

        <div className="mt-16 flex justify-center items-center gap-12 text-center flex-wrap max-w-4xl mx-auto">
          <div className="group cursor-default">
            <div className="text-3xl font-bold bg-gradient-to-r from-primary-500 to-purple-500 bg-clip-text text-transparent mb-1 group-hover:scale-110 transition-transform duration-300">1M+</div>
            <div className="text-gray-400 text-sm group-hover:text-gray-300 transition-colors">Proofs Generated</div>
          </div>
          <div className="group cursor-default">
            <div className="text-3xl font-bold bg-gradient-to-r from-primary-500 to-purple-500 bg-clip-text text-transparent mb-1 group-hover:scale-110 transition-transform duration-300">99.9%</div>
            <div className="text-gray-400 text-sm group-hover:text-gray-300 transition-colors">Uptime</div>
          </div>
          <div className="group cursor-default">
            <div className="text-3xl font-bold bg-gradient-to-r from-primary-500 to-purple-500 bg-clip-text text-transparent mb-1 group-hover:scale-110 transition-transform duration-300">&lt;100ms</div>
            <div className="text-gray-400 text-sm group-hover:text-gray-300 transition-colors">Avg Response</div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Features() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current)
      }
    }
  }, [])

  const features = [
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      title: "High-Volume Verification",
      description: "Process thousands of proofs per second with our batching service powered by zkVerify."
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
      ),
      title: "Source Authentication",
      description: "Cryptographically prove the origin of any digital content at the point of creation."
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      title: "Real-Time Stamping",
      description: "Instant proof generation with timestamp verification for photos, articles, and data streams."
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
        </svg>
      ),
      title: "On-Chain Registry",
      description: "Immutable record of verified content stored on Arweave and Ethereum L2s."
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
        </svg>
      ),
      title: "Simple API",
      description: "Easy integration with SDKs for web, mobile, and IoT devices. Start in minutes."
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
        </svg>
      ),
      title: "Privacy Preserving",
      description: "Zero-knowledge proofs ensure data privacy while proving authenticity."
    }
  ]

  return (
    <section ref={sectionRef} id="features" className="min-h-screen w-full flex items-center justify-center px-6 py-32 relative">
      <div className={`w-full max-w-7xl mx-auto relative z-10 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Built for Scale
          </h2>
          <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto">
            Enterprise-grade infrastructure designed to handle millions of verification requests per day
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="p-6 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl hover:bg-white/10 transition-all duration-300 hover:border-primary-500/50 hover:shadow-lg hover:shadow-primary-500/20 hover:-translate-y-1 group cursor-pointer"
              style={{
                animation: isVisible ? `fadeInUp 0.6s ease-out ${index * 0.1}s both` : 'none'
              }}
            >
              <div className="w-16 h-16 bg-gradient-to-br from-primary-500/20 to-purple-600/20 rounded-lg flex items-center justify-center mb-4 text-primary-500 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-2 group-hover:text-primary-400 transition-colors">{feature.title}</h3>
              <p className="text-gray-400 group-hover:text-gray-300 transition-colors">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Technology() {
  return (
    <section id="technology" className="min-h-screen flex items-center justify-center px-6 py-32 relative">
      <div className="w-full max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Technical Architecture
          </h2>
          <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto">
            Powered by zkVerify and built on battle-tested cryptographic primitives
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12 w-full">
          <div className="p-8 bg-gradient-to-br from-primary-500/10 to-purple-600/10 border border-primary-500/30 rounded-2xl hover:border-primary-500/50 hover:shadow-xl hover:shadow-primary-500/20 transition-all duration-300 cursor-pointer group">
            <h3 className="text-2xl font-bold text-white mb-4">ZKP Workflow</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0">1</div>
                <div>
                  <h4 className="font-semibold text-white mb-1">Data Creation</h4>
                  <p className="text-gray-400 text-sm">Device generates hash(data) + timestamp</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0">2</div>
                <div>
                  <h4 className="font-semibold text-white mb-1">Proof Generation</h4>
                  <p className="text-gray-400 text-sm">Generate ZKP using device private key</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0">3</div>
                <div>
                  <h4 className="font-semibold text-white mb-1">Batch Verification</h4>
                  <p className="text-gray-400 text-sm">Submit to zkVerify for efficient verification</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0">4</div>
                <div>
                  <h4 className="font-semibold text-white mb-1">On-Chain Logging</h4>
                  <p className="text-gray-400 text-sm">Store verified proof on Arweave/Ethereum L2</p>
                </div>
              </div>
            </div>
          </div>

          <div className="p-8 bg-gradient-to-br from-purple-600/10 to-pink-600/10 border border-purple-500/30 rounded-2xl hover:border-purple-500/50 hover:shadow-xl hover:shadow-purple-500/20 transition-all duration-300 cursor-pointer group">
            <h3 className="text-2xl font-bold text-white mb-4">Tech Stack</h3>
            <div className="space-y-3">
              <div className="p-4 bg-white/5 rounded-lg border border-white/10 hover:bg-white/10 hover:border-purple-500/30 transition-all duration-200">
                <div className="font-mono text-primary-400 text-sm mb-1">ZKP System</div>
                <div className="text-white font-semibold">Circom / SnarkJS (Groth16)</div>
              </div>
              <div className="p-4 bg-white/5 rounded-lg border border-white/10 hover:bg-white/10 hover:border-purple-500/30 transition-all duration-200">
                <div className="font-mono text-primary-400 text-sm mb-1">Verification</div>
                <div className="text-white font-semibold">zkVerify Network</div>
              </div>
              <div className="p-4 bg-white/5 rounded-lg border border-white/10 hover:bg-white/10 hover:border-purple-500/30 transition-all duration-200">
                <div className="font-mono text-primary-400 text-sm mb-1">Smart Contracts</div>
                <div className="text-white font-semibold">Solidity + Foundry</div>
              </div>
              <div className="p-4 bg-white/5 rounded-lg border border-white/10 hover:bg-white/10 hover:border-purple-500/30 transition-all duration-200">
                <div className="font-mono text-primary-400 text-sm mb-1">Backend</div>
                <div className="text-white font-semibold">Go / Rust (High-throughput)</div>
              </div>
              <div className="p-4 bg-white/5 rounded-lg border border-white/10 hover:bg-white/10 hover:border-purple-500/30 transition-all duration-200">
                <div className="font-mono text-primary-400 text-sm mb-1">Storage</div>
                <div className="text-white font-semibold">Arweave + Ethereum L2</div>
              </div>
            </div>
          </div>
        </div>

        <div className="p-10 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl hover:border-white/20 transition-all duration-300">
          <h3 className="text-3xl font-bold text-white mb-8 text-center">Performance Metrics</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center group">
              <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary-500 to-purple-500 bg-clip-text text-transparent mb-2 group-hover:scale-110 transition-transform duration-300">1000+</div>
              <div className="text-gray-400 text-sm md:text-base">Proofs/second</div>
            </div>
            <div className="text-center group">
              <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary-500 to-purple-500 bg-clip-text text-transparent mb-2 group-hover:scale-110 transition-transform duration-300">&lt;50ms</div>
              <div className="text-gray-400 text-sm md:text-base">Proof Generation</div>
            </div>
            <div className="text-center group">
              <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary-500 to-purple-500 bg-clip-text text-transparent mb-2 group-hover:scale-110 transition-transform duration-300">99.99%</div>
              <div className="text-gray-400 text-sm md:text-base">Reliability</div>
            </div>
            <div className="text-center group">
              <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary-500 to-purple-500 bg-clip-text text-transparent mb-2 group-hover:scale-110 transition-transform duration-300">$0.001</div>
              <div className="text-gray-400 text-sm md:text-base">Cost per Proof</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function UseCases() {
  const useCases = [
    {
      title: "News Organizations",
      description: "Prove authenticity of photos and articles at the point of creation. Combat misinformation with verifiable journalism.",
      icon: "📰",
      stats: "10K+ articles verified daily"
    },
    {
      title: "AI/ML Companies",
      description: "Verify model training data provenance and dataset authenticity. Ensure AI transparency and compliance.",
      icon: "🤖",
      stats: "1M+ datasets stamped"
    },
    {
      title: "IoT & Hardware",
      description: "Authenticate sensor data from devices. Prevent tampering in supply chain and industrial systems.",
      icon: "📡",
      stats: "500K+ devices integrated"
    },
    {
      title: "Social Platforms",
      description: "Offer 'Verified Source' badges for content. Build trust with your community through transparency.",
      icon: "🌐",
      stats: "100M+ posts verified"
    }
  ]

  return (
    <section id="use-cases" className="min-h-screen flex items-center justify-center px-6 py-32 relative">
      <div className="w-full max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Who Uses OriginStamp?
          </h2>
          <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto">
            Trusted by organizations fighting deepfakes and ensuring data integrity
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 w-full">
          {useCases.map((useCase, index) => (
            <div 
              key={index}
              className="p-8 bg-gradient-to-br from-white/5 to-white/0 border border-white/10 rounded-2xl hover:border-primary-500/50 hover:shadow-xl hover:shadow-primary-500/20 hover:-translate-y-2 transition-all duration-300 group cursor-pointer"
            >
              <div className="text-6xl mb-4 group-hover:scale-110 transition-transform duration-300">{useCase.icon}</div>
              <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-primary-400 transition-colors">{useCase.title}</h3>
              <p className="text-gray-400 mb-4 group-hover:text-gray-300 transition-colors">{useCase.description}</p>
              <div className="inline-block px-4 py-2 bg-primary-500/10 border border-primary-500/30 rounded-full text-primary-400 text-sm font-medium group-hover:bg-primary-500/20 group-hover:border-primary-500/50 transition-all">
                {useCase.stats}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 p-12 bg-gradient-to-r from-primary-500/20 to-purple-600/20 border border-primary-500/30 rounded-2xl text-center hover:border-primary-500/50 hover:shadow-2xl hover:shadow-primary-500/20 transition-all duration-300">
          <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">Ready to Get Started?</h3>
          <p className="text-xl md:text-2xl text-gray-300 mb-10 max-w-3xl mx-auto">
            Integrate OriginStamp in minutes. Start protecting your data today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-gradient-to-r from-primary-500 to-purple-600 text-white rounded-lg font-medium text-lg hover:shadow-2xl hover:shadow-primary-500/50 hover:scale-105 active:scale-95 transition-all duration-200">
              Start Free Trial
            </button>
            <button className="px-8 py-4 bg-white text-dark-900 rounded-lg font-medium text-lg hover:bg-gray-100 hover:scale-105 active:scale-95 transition-all duration-200">
              Contact Sales
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="w-full px-6 py-12 border-t border-white/10">
      <div className="w-full max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8 w-full">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-purple-600 rounded-lg"></div>
              <span className="text-xl font-bold text-white">OriginStamp</span>
            </div>
            <p className="text-gray-400 text-sm">
              ZK-powered data authenticity for the modern web.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Product</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
              <li><a href="#" className="hover:text-white transition-colors">API Reference</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">About</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Security</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-gray-400 text-sm">
          <p>© 2024 OriginStamp. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Twitter</a>
            <a href="#" className="hover:text-white transition-colors">GitHub</a>
            <a href="#" className="hover:text-white transition-colors">Discord</a>
            <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
