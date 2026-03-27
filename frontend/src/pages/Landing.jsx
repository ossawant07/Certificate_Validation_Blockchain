import PortalCard from "../components/PortalCard";
import { Settings, GraduationCap, CheckCircle, ShieldCheck, Zap, Globe, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <div className="w-full bg-white">
      {/* Hero Section */}
      <section className="relative bg-white overflow-hidden pt-16 pb-24 lg:pt-32 lg:pb-40 border-b border-gray-100">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-50/80 via-white to-white opacity-60"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 animate-fade-in-up">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 text-indigo-700 font-semibold text-sm mb-8 border border-indigo-100 shadow-sm hover:shadow-md transition-shadow cursor-default">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-indigo-500"></span>
              </span>
              Powered by Immutable Smart Contracts
            </div>
            
            <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 tracking-tight mb-8 leading-tight">
              The Future of <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">Credential Verification</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-500 font-medium mb-12 leading-relaxed max-w-3xl mx-auto">
              Issue, manage, and verify academic records with cryptographically secure, tamper-proof blockchain technology. Abandon paper, embrace digital trust.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/verifier" className="w-full sm:w-auto px-8 py-4 bg-indigo-600 text-white rounded-xl font-bold text-lg hover:bg-indigo-700 transition-all shadow-lg hover:shadow-indigo-600/30 flex items-center justify-center gap-2 group border border-transparent">
                Verify a Certificate
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/admin-login" className="w-full sm:w-auto px-8 py-4 bg-white text-gray-900 border border-gray-200 rounded-xl font-bold text-lg hover:bg-gray-50 hover:border-gray-300 transition-all flex items-center justify-center gap-2 shadow-sm">
                 University Login
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats/Logo Cloud Equivalent */}
      <section className="bg-gray-900 py-12 border-y border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center md:divide-x divide-gray-800">
                <div className="px-4">
                   <div className="text-4xl font-extrabold text-white mb-2 tracking-tight">100%</div>
                   <div className="text-gray-400 font-medium text-sm uppercase tracking-wider">Immutable Records</div>
                </div>
                <div className="px-4">
                   <div className="text-4xl font-extrabold text-white mb-2 tracking-tight">0</div>
                   <div className="text-gray-400 font-medium text-sm uppercase tracking-wider">Points of Failure</div>
                </div>
                <div className="px-4">
                   <div className="text-4xl font-extrabold text-white mb-2 tracking-tight">&lt;1s</div>
                   <div className="text-gray-400 font-medium text-sm uppercase tracking-wider">Verification Time</div>
                </div>
                <div className="px-4">
                   <div className="text-4xl font-extrabold text-white mb-2 tracking-tight">256-bit</div>
                   <div className="text-gray-400 font-medium text-sm uppercase tracking-wider">Crypto Security</div>
                </div>
            </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-gray-50 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Why Blockchain for Credentials?</h2>
            <p className="text-gray-500 text-lg">Traditional paper certificates are easily forged and incredibly tedious for employers to verify. Our decentralized system solves this globally.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
               <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mb-8 border border-blue-100">
                 <ShieldCheck className="w-7 h-7 text-blue-600" />
               </div>
               <h3 className="text-xl font-bold text-gray-900 mb-4">Cryptographically Tamper-Proof</h3>
               <p className="text-gray-500 leading-relaxed">Once a certificate is successfully minted onto the blockchain network, its underlying data can never be altered, deleted, or forged by any malicious actors.</p>
            </div>

            <div className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
               <div className="w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center mb-8 border border-indigo-100">
                 <Zap className="w-7 h-7 text-indigo-600" />
               </div>
               <h3 className="text-xl font-bold text-gray-900 mb-4">Instantaneous Verification</h3>
               <p className="text-gray-500 leading-relaxed">Employers can verify candidate credentials in literally milliseconds via checking the QR code or providing the unique Certificate Hash, skipping weeks of manual checks.</p>
            </div>

            <div className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
               <div className="w-14 h-14 bg-purple-50 rounded-2xl flex items-center justify-center mb-8 border border-purple-100">
                 <Globe className="w-7 h-7 text-purple-600" />
               </div>
               <h3 className="text-xl font-bold text-gray-900 mb-4">Decentralized & Global Access</h3>
               <p className="text-gray-500 leading-relaxed">Stored fully on a robust decentralized network, which means your records are mathematically guaranteed to be accessible 24/7 from anywhere in the world.</p>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works / Portals */}
      <section className="py-24 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Access Your Respective Portal</h2>
            <p className="text-gray-500 text-lg">Select the appropriate platform instance to manage, view, or verify blockchain academic credentials.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <PortalCard
                title="University Core"
                description="Secure root dashboard for university administrators to register students and securely mint tamper-proof certificates."
                path="/admin-login"
                icon={Settings}
            />

            <PortalCard
                title="Student Gateway"
                description="Login directly with your student administrative credentials to view, download, and share your blockchain certifications."
                path="/student"
                icon={GraduationCap}
            />

            <PortalCard
                title="Public Verification"
                description="A public utility to instantly verify any given certificate's authenticity by uploading its QR code or entering the ID."
                path="/verifier"
                icon={CheckCircle}
            />
          </div>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="bg-gray-50 border-t border-gray-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="flex items-center justify-center gap-2 mb-4">
                <ShieldCheck className="w-6 h-6 text-indigo-600" />
                <span className="font-bold text-xl text-gray-900 tracking-tight">BlockCert Protocol</span>
            </div>
            <p className="text-gray-500 text-sm font-medium">© {new Date().getFullYear()} Blockchain Certificate Validation System. Setting the standard for academic trust.</p>
        </div>
      </footer>
    </div>
  );
}