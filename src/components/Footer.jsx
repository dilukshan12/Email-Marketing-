import BrandMark from './BrandMark';
import { Mail, Linkedin, Twitter } from 'lucide-react';

const Footer = () => {
  const footerLinks = {
    Product: ['Features', 'Pricing', 'Integrations', 'API'],
    Company: ['About', 'Blog', 'Careers', 'Press'],
    Legal: ['Privacy', 'Terms', 'Security', ],
  };

  return (
    <footer className="bg-gradient-to-b from-white to-blue-50/30 border-t border-blue-100/50 py-16">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-6 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <BrandMark size={40} variant="tile" />
              <span className="text-2xl font-bold tracking-tight text-foreground">Vedha</span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6">
              Email marketing reimagined. Create stunning campaigns that convert, powered by AI.
            </p>
            <div className="flex gap-3">
              <a 
                href="#" 
                className="w-10 h-10 rounded-xl bg-white border border-blue-100 flex items-center justify-center hover:bg-blue-50 hover:border-blue-200 transition-all duration-300 shadow-soft hover:shadow-medium group"
              >
                <Twitter className="w-5 h-5 text-foreground/60 group-hover:text-blue-600 transition-colors" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 rounded-xl bg-white border border-blue-100 flex items-center justify-center hover:bg-blue-50 hover:border-blue-200 transition-all duration-300 shadow-soft hover:shadow-medium group"
              >
                <Linkedin className="w-5 h-5 text-foreground/60 group-hover:text-blue-600 transition-colors" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 rounded-xl bg-white border border-blue-100 flex items-center justify-center hover:bg-blue-50 hover:border-blue-200 transition-all duration-300 shadow-soft hover:shadow-medium group"
              >
                <Mail className="w-5 h-5 text-foreground/60 group-hover:text-blue-600 transition-colors" />
              </a>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-semibold mb-4 text-foreground">{category}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-300"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-blue-100/50 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © 2026 Vedha. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground">
            Designed and developed by Dilukshan
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
