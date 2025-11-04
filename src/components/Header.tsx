'use client'

import Image from "next/image"
import LanguageSwitch from "./LanguageSwitch"
import ModeToggler from "./mode-toggler"
import { Link } from "@/i18n/navigation"
import { useTranslations } from 'next-intl'
import { useState } from 'react'
import { MenuIcon, XIcon, ChevronDownIcon } from 'lucide-react'
import { Button } from './ui/button'
import { Separator } from './ui/separator'

const Header = () => {
  const t = useTranslations('Header')
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isServicesOpen, setIsServicesOpen] = useState(false)

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  const toggleServices = () => {
    setIsServicesOpen(!isServicesOpen)
  }

  const serviceItems = [
    { key: 'allServices', href: '' },
    { key: 'designAndConstruction', href: 'design-and-construction' },
    { key: 'evaluationAndConsultations', href: 'evaluation-and-consultations' },
    { key: 'furnishingAndPreparation', href: 'furnishing-and-preparation' },
    { key: 'managementAndOperation', href: 'management-and-operation' },
    { key: 'medicalSuppliesProvision', href: 'medical-supplies-provision' }
  ]

  return (
    <header className="sticky top-0 z-50 border-b bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-36">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <Image 
              src="/assets/images/logo.svg" 
              height={50} 
              width={150} 
              alt="logo"
              className="h-12 w-auto"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            <Link href="/" className="px-4 py-2 text-sm font-medium text-foreground hover:text-primary transition-colors">
              {t('home')}
            </Link>
            <Link href="/about-us" className="px-4 py-2 text-sm font-medium text-foreground hover:text-primary transition-colors">
              {t('aboutUs')}
            </Link>
            
            {/* Services Dropdown */}
            <div className="relative group">
              <button
                className="px-4 py-2 text-sm font-medium text-foreground hover:text-primary transition-colors flex items-center gap-1"
                onClick={toggleServices}
              >
                {t('services')}
                <ChevronDownIcon className="w-4 h-4" />
              </button>
              <div className={`absolute top-full left-0 mt-1 w-64 bg-popover border border-border rounded-md shadow-lg opacity-0 invisible transition-all duration-200 ${isServicesOpen ? 'opacity-100 visible' : ''}`}>
                <div className="py-1">
                  {serviceItems.map((item, index) => (
                    <Link
                      key={index}
                      href={`/services/${item.href}`}
                      className="block px-4 py-2 text-sm text-foreground hover:bg-accent transition-colors"
                      onClick={() => setIsServicesOpen(false)}
                    >
                      {t(item.key)}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* <Link href="/products" className="px-4 py-2 text-sm font-medium text-foreground hover:text-primary transition-colors">
              {t('products')}
            </Link> */}
            <Link href="/blog" className="px-4 py-2 text-sm font-medium text-foreground hover:text-primary transition-colors">
              {t('news')}
            </Link>
            <Link href="/contact" className="px-4 py-2 text-sm font-medium text-foreground hover:text-primary transition-colors">
              {t('contact')}
            </Link>
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-2">
            <LanguageSwitch />
            <ModeToggler />
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleMobileMenu}
              className="text-foreground"
            >
              {isMobileMenuOpen ? <XIcon className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-border">
            {/* Language and Theme Controls */}
            <div className="flex items-center justify-center gap-4 px-4 pb-4">
              <LanguageSwitch />
              <ModeToggler />
            </div>
            <Separator className="mb-4" />
            <nav className="flex flex-col space-y-2">
              <Link
                href="/"
                className="px-4 py-2 text-sm font-medium text-foreground hover:bg-accent rounded-md transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {t('home')}
              </Link>
              <Link
                href="/about-us"
                className="px-4 py-2 text-sm font-medium text-foreground hover:bg-accent rounded-md transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {t('aboutUs')}
              </Link>
              
              {/* Services Section in Mobile */}
              <div>
                <button
                  className="w-full px-4 py-2 text-sm font-medium text-foreground hover:bg-accent rounded-md transition-colors flex items-center justify-between"
                  onClick={toggleServices}
                >
                  <span>{t('services')}</span>
                  <ChevronDownIcon className={`w-4 h-4 transition-transform ${isServicesOpen ? 'rotate-180' : ''}`} />
                </button>
                {isServicesOpen && (
                  <div className="pl-4 mt-2 space-y-2">
                    {serviceItems.map((item, index) => (
                      <Link
                        key={index}
                        href={`/services/${item.href}`}
                        className="block px-4 py-2 text-sm text-muted-foreground hover:bg-accent rounded-md transition-colors"
                        onClick={() => {
                          setIsMobileMenuOpen(false)
                          setIsServicesOpen(false)
                        }}
                      >
                        {t(item.key)}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* <Link
                href="/products"
                className="px-4 py-2 text-sm font-medium text-foreground hover:bg-accent rounded-md transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {t('products')}
              </Link> */}
              <Link
                href="/blog"
                className="px-4 py-2 text-sm font-medium text-foreground hover:bg-accent rounded-md transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {t('news')}
              </Link>
              <Link
                href="/contact"
                className="px-4 py-2 text-sm font-medium text-foreground hover:bg-accent rounded-md transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {t('contact')}
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header