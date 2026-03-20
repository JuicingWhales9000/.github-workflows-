import { FaSnowflake, FaPhone, FaEnvelope, FaInstagram, FaFacebook } from 'react-icons/fa'

export default function Footer() {
  return (
    <footer id="contact" className="bg-navy text-white py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <FaSnowflake className="text-frosty-teal text-2xl" aria-hidden="true" />
            <span className="font-heading font-bold text-2xl">Chillville Snowcones</span>
          </div>
          <p className="text-white/70 max-w-md mx-auto">
            Follow us on Instagram and Facebook for location updates and that sweet treat!
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-8 text-sm">
          <a href="tel:5055760624" className="flex items-center gap-2 hover:text-frosty-teal transition-colors">
            <FaPhone aria-hidden="true" /> 505-576-0624
          </a>
          <a href="mailto:Chillville030@gmail.com" className="flex items-center gap-2 hover:text-frosty-teal transition-colors">
            <FaEnvelope aria-hidden="true" /> Chillville030@gmail.com
          </a>
        </div>

        <div className="flex items-center justify-center gap-6 mb-8">
          <a
            href="https://instagram.com/chillville_505_snowcones"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="text-2xl hover:text-frosty-teal transition-colors"
          >
            <FaInstagram />
          </a>
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="text-2xl hover:text-frosty-teal transition-colors"
          >
            <FaFacebook />
          </a>
        </div>

        <div className="border-t border-white/20 pt-6 text-center text-sm text-white/50">
          &copy; 2026 Chillville Snowcones. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
