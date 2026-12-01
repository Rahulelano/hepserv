import { useEffect, useState, useRef } from 'react';
import { Menu, X, Phone, ChevronDown, Sparkles, ArrowRight, Mail } from 'lucide-react';
import { services, contactInfo, ServiceInfo } from '@/data/services';
import { brands, BrandInfo, getBrandApplianceSlug } from '@/data/brands';
import BrandLogo from '@/components/BrandLogo';
import { getWhatsAppUrl } from '@/lib/whatsapp';

type NavbarProps = {
  currentPath: string;
  navigate: (path: string) => void;
};

// Desired brand ordering: Siemens, Samsung, LG, IFB, Bosch, Godrej, Bajaj, Haier, Whirlpool, Sony, Mi, Daikin, O-General
const brandOrder = ['siemens', 'samsung', 'lg', 'ifb', 'bosch', 'godrej', 'bajaj', 'haier', 'whirlpool', 'sony', 'mi', 'daikin', 'o-general'];
const sortedBrands: BrandInfo[] = brandOrder
  .map((id) => brands.find((b) => b.id === id))
  .filter((b): b is BrandInfo => !!b);

export default function Navbar({ currentPath, navigate }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileExpandedService, setMobileExpandedService] = useState<string | null>(null);
  const dropdownTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setActiveDropdown(null);
  }, [currentPath]);

  const handleNav = (path: string) => {
    navigate(path);
    setOpen(false);
    setActiveDropdown(null);
  };

  const handleMouseEnter = (id: string) => {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
    }
    setActiveDropdown(id);
  };

  const handleMouseLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 150);
  };

  const toggleDropdown = (id: string) => {
    setActiveDropdown(activeDropdown === id ? null : id);
  };

  const toggleMobileService = (slug: string) => {
    setMobileExpandedService(mobileExpandedService === slug ? null : slug);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out ${scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-md border-b border-slate-200'
          : 'bg-white border-b border-slate-200/80'
          }`}
      >
        {/* Top bar - Exact Brand Blue Ribbon matching visiting card */}
        <div className="hidden md:block bg-[#004fa0] text-white text-xs border-b border-blue-900/30 transition-colors duration-300">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between py-2">
            <span className="font-medium tracking-wide flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-[#fc6102]" />
              Trusted Multi-Brand Appliance Service in Coimbatore since 2015
            </span>
            <div className="flex items-center gap-6">
              <a
                href="mailto:hapserv@gmail.com"
                className="hidden lg:flex items-center gap-1.5 hover:text-[#fc6102] transition-colors duration-200"
              >
                <Mail className="w-3.5 h-3.5 text-[#fc6102]" />
                <span className="font-semibold text-white">hapserv@gmail.com</span>
              </a>
              {contactInfo.phones.map((phone) => (
                <a
                  key={phone}
                  href={`tel:+91${phone}`}
                  className="flex items-center gap-1.5 hover:text-[#fc6102] transition-colors duration-200"
                >
                  <Phone className="w-3.5 h-3.5 text-[#fc6102]" />
                  <span className="font-semibold text-white">{phone}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Main nav */}
        <nav className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-2 sm:py-2.5 md:py-3">
            {/* Brand Logo (Horse Graphic) in crisp white badge */}
            <button
              onClick={() => handleNav('/')}
              className="flex items-center group shrink-0 py-0.5"
              aria-label="Hap Serv Home"
            >
              <div className="bg-white rounded-xl px-2.5 sm:px-3 py-1 border border-slate-200/80 shadow-xs flex items-center group-hover:scale-105 transition-transform duration-300">
                <img
                  src="/images/logo.png"
                  alt="Hap Serv - Home Appliance Service"
                  className="h-10 sm:h-11 md:h-12 lg:h-11 w-auto object-contain"
                />
              </div>
            </button>

            {/* Mobile Brand Text Graphic in crisp white badge (Separate, Not Combined) */}
            <button
              onClick={() => handleNav('/')}
              className="lg:hidden flex-1 flex items-center justify-center ml-2 sm:ml-3 mr-2 sm:mr-3 py-0.5 group min-w-0"
              aria-label="Hap Serv - Home Appliance Service"
            >
              <div className="w-full bg-white rounded-xl px-2.5 sm:px-3 py-1 border border-slate-200/80 shadow-xs flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                <img
                  src="/images/logo-text.png"
                  alt="Hap Serv - Home Appliance Service"
                  className="h-[36px] xs:h-[40px] sm:h-[44px] w-auto max-w-[210px] xs:max-w-[245px] sm:max-w-[280px] object-contain"
                />
              </div>
            </button>

            {/* Desktop nav items */}
            <ul className="hidden lg:flex items-center justify-center gap-0.5 xl:gap-1.5">
              {/* Home */}
              <li>
                <button
                  onClick={() => handleNav('/')}
                  className={`px-2.5 py-1.5 xl:px-3 xl:py-2 rounded-lg text-xs xl:text-sm font-semibold transition-all ${currentPath === '/'
                    ? 'text-[#fc6102] bg-orange-50 font-bold ring-1 ring-[#fc6102]/30 shadow-xs'
                    : 'text-[#004fa0] hover:text-[#fc6102] hover:bg-orange-50/60'
                    }`}
                >
                  Home
                </button>
              </li>

              {/* About */}
              <li>
                <button
                  onClick={() => handleNav('/about')}
                  className={`px-2.5 py-1.5 xl:px-3 xl:py-2 rounded-lg text-xs xl:text-sm font-semibold transition-all ${currentPath === '/about'
                    ? 'text-[#fc6102] bg-orange-50 font-bold ring-1 ring-[#fc6102]/30 shadow-xs'
                    : 'text-[#004fa0] hover:text-[#fc6102] hover:bg-orange-50/60'
                    }`}
                >
                  About
                </button>
              </li>

              {/* Dynamic Service Dropdowns for all 5 appliances */}
              {services.map((service: ServiceInfo) => {
                const isServiceActive =
                  currentPath === `/${service.slug}` ||
                  sortedBrands.some(
                    (b) => currentPath === `/${getBrandApplianceSlug(b.id, service.slug)}`
                  );
                const isMenuOpen = activeDropdown === service.slug;

                return (
                  <li
                    key={service.slug}
                    className="relative"
                    onMouseEnter={() => handleMouseEnter(service.slug)}
                    onMouseLeave={handleMouseLeave}
                  >
                    <button
                      onClick={() => toggleDropdown(service.slug)}
                      className={`flex items-center gap-1 px-2.5 py-1.5 xl:px-3 xl:py-2 rounded-lg text-xs xl:text-sm font-semibold whitespace-nowrap transition-all group ${isServiceActive
                        ? 'text-[#fc6102] bg-orange-50 font-bold ring-1 ring-[#fc6102]/30 shadow-xs'
                        : 'text-[#004fa0] hover:text-[#fc6102] hover:bg-orange-50/60'
                        }`}
                    >
                      <span>{service.shortTitle}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 text-[#004fa0] group-hover:text-[#fc6102] transition-transform duration-200 ${isMenuOpen ? 'rotate-180 text-[#fc6102]' : ''
                          }`}
                      />
                    </button>

                    {/* Brand Dropdown Menu - 100% Solid Crisp White Background (Non-Transparent) */}
                    {isMenuOpen && (
                      <div className="absolute top-full left-0 mt-1 w-72 rounded-2xl bg-white shadow-2xl shadow-slate-900/15 border border-slate-200 py-2.5 z-50 animate-fade-in opacity-100">
                        <div className="px-3.5 pb-2 mb-1 border-b border-slate-100 flex items-center justify-between bg-slate-50/80 rounded-t-xl">
                          <span className="text-[10px] font-bold text-[#fc6102] uppercase tracking-wider">
                            {service.shortTitle} Brands
                          </span>
                          <span className="text-[10px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                            Doorstep 24/7
                          </span>
                        </div>

                        {/* List of brands for this service */}
                        <div className="py-1 bg-white">
                          {sortedBrands
                            .filter((brand) => brand.popularAppliances.some((a) => a.serviceSlug === service.slug))
                            .map((brand) => {
                              const brandAppSlug = getBrandApplianceSlug(brand.id, service.slug);
                              const isActive = currentPath === `/${brandAppSlug}`;

                              return (
                                <button
                                  key={brand.id}
                                  onClick={() => handleNav(`/${brandAppSlug}`)}
                                  className={`w-full flex items-center gap-3 px-3.5 py-2 text-left text-xs font-medium transition-all group ${isActive
                                    ? 'bg-orange-50 text-[#fc6102] font-bold border-l-2 border-[#fc6102]'
                                    : 'text-[#004fa0] hover:bg-orange-50/70 hover:text-[#fc6102]'
                                    }`}
                                >
                                  <div className="w-6 h-6 rounded-lg bg-slate-100 border border-slate-200 p-1 flex items-center justify-center shrink-0 group-hover:scale-105 group-hover:border-[#fc6102]/40 transition-all">
                                    <BrandLogo brand={brand.id} variant="icon" className="w-full h-full object-contain" />
                                  </div>
                                  <span className="flex-1 group-hover:translate-x-0.5 transition-transform font-medium">
                                    {brand.name} {service.shortTitle} Service
                                  </span>
                                </button>
                              );
                            })}
                        </div>

                        {/* Direct link to main service page */}
                        <div className="mt-1 pt-2 px-3.5 border-t border-slate-100 bg-slate-50/80 rounded-b-xl">
                          <button
                            onClick={() => handleNav(`/${service.slug}`)}
                            className="w-full flex items-center justify-between py-1.5 text-[11px] font-bold text-[#fc6102] hover:text-[#004fa0] transition-colors"
                          >
                            <span>All {service.shortTitle} Services</span>
                            <ArrowRight className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    )}
                  </li>
                );
              })}

              {/* Gallery */}
              <li>
                <button
                  onClick={() => handleNav('/gallery')}
                  className={`px-2.5 py-1.5 xl:px-3 xl:py-2 rounded-lg text-xs xl:text-sm font-semibold transition-all ${currentPath === '/gallery'
                    ? 'text-[#fc6102] bg-orange-50 font-bold ring-1 ring-[#fc6102]/30 shadow-xs'
                    : 'text-[#004fa0] hover:text-[#fc6102] hover:bg-orange-50/60'
                    }`}
                >
                  Gallery
                </button>
              </li>

              {/* Contact */}
              <li>
                <button
                  onClick={() => handleNav('/contact')}
                  className={`px-2.5 py-1.5 xl:px-3 xl:py-2 rounded-lg text-xs xl:text-sm font-semibold transition-all ${currentPath === '/contact'
                    ? 'text-[#fc6102] bg-orange-50 font-bold ring-1 ring-[#fc6102]/30 shadow-xs'
                    : 'text-[#004fa0] hover:text-[#fc6102] hover:bg-orange-50/60'
                    }`}
                >
                  Contact
                </button>
              </li>
            </ul>

            {/* CTA Button */}
            <a
              href={getWhatsAppUrl('Hello Hap Serv, I would like to book a doorstep appliance service.')}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden lg:flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#fc6102] hover:bg-[#e05500] text-white text-xs xl:text-sm font-semibold hover:shadow-lg hover:shadow-orange-500/25 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 shadow-md shadow-orange-500/20 shrink-0 group"
            >
              <Phone className="w-4 h-4 group-hover:rotate-12 group-hover:scale-110 transition-transform duration-200" />
              <span className="whitespace-nowrap">Book on WhatsApp</span>
            </a>

            {/* Mobile toggle with dark blue icon visible on white header */}
            <button
              onClick={() => setOpen(!open)}
              className="lg:hidden flex items-center justify-center w-10 h-10 rounded-lg text-[#004fa0] hover:bg-slate-100 transition-colors shrink-0"
              aria-label="Toggle menu"
              aria-expanded={open}
            >
              {open ? <X className="w-6 h-6 text-[#004fa0]" /> : <Menu className="w-6 h-6 text-[#004fa0]" />}
            </button>
          </div>
        </nav>

        {/* Mobile menu - Crisp White solid background */}
        <div
          className={`lg:hidden overflow-y-auto transition-all duration-300 ease-in-out ${open ? 'max-h-[85vh] opacity-100 border-b border-slate-200 shadow-2xl shadow-slate-900/20' : 'max-h-0 opacity-0'
            }`}
        >
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-4 bg-white border-t border-slate-200">
            <ul className="flex flex-col gap-1">
              <li>
                <button
                  onClick={() => handleNav('/')}
                  className={`w-full text-left px-3.5 py-2 rounded-lg text-sm font-semibold ${currentPath === '/' ? 'text-[#fc6102] bg-orange-50 font-bold' : 'text-[#004fa0]'
                    }`}
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('/about')}
                  className={`w-full text-left px-3.5 py-2 rounded-lg text-sm font-semibold ${currentPath === '/about' ? 'text-[#fc6102] bg-orange-50 font-bold' : 'text-[#004fa0]'
                    }`}
                >
                  About
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('/gallery')}
                  className={`w-full text-left px-3.5 py-2 rounded-lg text-sm font-semibold ${currentPath === '/gallery' ? 'text-[#fc6102] bg-orange-50 font-bold' : 'text-[#004fa0]'
                    }`}
                >
                  Repair Gallery
                </button>
              </li>

              {/* Mobile Appliance Accordions with Brand Sub-links */}
              {services.map((service) => {
                const isExpanded = mobileExpandedService === service.slug;

                return (
                  <li key={service.slug} className="border-t border-slate-100 pt-1">
                    <div className="flex items-center justify-between">
                      <button
                        onClick={() => handleNav(`/${service.slug}`)}
                        className={`text-left px-3.5 py-2 rounded-lg text-sm font-semibold flex-1 ${currentPath === `/${service.slug}` ? 'text-[#fc6102] bg-orange-50' : 'text-[#004fa0]'
                          }`}
                      >
                        {service.title}
                      </button>
                      <button
                        onClick={() => toggleMobileService(service.slug)}
                        className="p-2 text-[#fc6102] hover:text-[#004fa0]"
                        aria-label={`Expand ${service.title} brands`}
                      >
                        <ChevronDown
                          className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-180 text-[#fc6102]' : ''}`}
                        />
                      </button>
                    </div>

                    {isExpanded && (
                      <div className="pl-5 pr-2 py-1.5 space-y-1 bg-slate-50 border border-slate-200 rounded-lg">
                        <span className="text-[10px] font-bold text-[#fc6102] uppercase tracking-wider block px-2 pb-1">
                          Select Brand:
                        </span>
                        {sortedBrands
                          .filter((brand) => brand.popularAppliances.some((a) => a.serviceSlug === service.slug))
                          .map((brand) => {
                            const brandAppSlug = getBrandApplianceSlug(brand.id, service.slug);
                            return (
                              <button
                                key={brand.id}
                                onClick={() => handleNav(`/${brandAppSlug}`)}
                                className="w-full flex items-center gap-2.5 py-1.5 px-2 rounded-md text-xs font-medium text-slate-700 hover:text-[#fc6102] hover:bg-orange-50"
                              >
                                <BrandLogo brand={brand.id} variant="icon" className="w-3.5 h-3.5" />
                                <span>{brand.name} {service.shortTitle} Service</span>
                              </button>
                            );
                          })}
                      </div>
                    )}
                  </li>
                );
              })}

              <li className="border-t border-slate-100 pt-1">
                <button
                  onClick={() => handleNav('/contact')}
                  className={`w-full text-left px-3.5 py-2 rounded-lg text-sm font-semibold ${currentPath === '/contact' ? 'text-[#fc6102] bg-orange-50 font-bold' : 'text-[#004fa0]'
                    }`}
                >
                  Contact Us
                </button>
              </li>
            </ul>

            <div className="mt-4 pt-3 border-t border-slate-200 flex flex-col gap-2.5">
              <a
                href={getWhatsAppUrl('Hello Hap Serv, I would like to book a doorstep service.')}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg bg-[#fc6102] text-white text-sm font-semibold hover:bg-[#e05500] shadow-md shadow-orange-500/25 transition-all"
              >
                <Phone className="w-4 h-4" />
                Book on WhatsApp (9943893668)
              </a>
              <div className="flex flex-wrap items-center gap-3 pt-2 text-xs text-slate-600">
                {contactInfo.phones.map((phone) => (
                  <a
                    key={phone}
                    href={`tel:+91${phone}`}
                    className="flex items-center gap-1.5 text-[#004fa0] hover:text-[#fc6102] font-semibold"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#fc6102]" />
                    {phone}
                  </a>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-3 pt-1 text-xs text-slate-600">
                <a
                  href="mailto:hapserv@gmail.com"
                  className="flex items-center gap-1.5 text-[#004fa0] hover:text-[#fc6102] font-semibold"
                >
                  <Mail className="w-3.5 h-3.5 text-[#fc6102]" />
                  <span>hapserv@gmail.com</span>
                </a>
                <a
                  href="mailto:info@homeapplianceservice.co.in"
                  className="flex items-center gap-1.5 text-[#004fa0] hover:text-[#fc6102] font-semibold truncate"
                >
                  <Mail className="w-3.5 h-3.5 text-[#fc6102]" />
                  <span>info@homeapplianceservice.co.in</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Spacer to maintain flow height for fixed navbar */}
      <div className="h-[64px] md:h-[100px]" aria-hidden="true" />
    </>
  );
}
