"use client"

import { useState } from "react"
import { Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger, SheetClose } from "@/components/ui/sheet"
import { useIsMobile } from "@/hooks/use-mobile"
import Link from "next/link"

export function MobileToolbar() {
  const isMobile = useIsMobile()
  const [isOpen, setIsOpen] = useState(false)

  if (!isMobile) return null

  return (
    <div className="absolute top-4 right-4 z-50 md:hidden">
      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetTrigger asChild>
          <Button variant="outline" size="icon" className="bg-white border-gray-200 shadow-sm hover:bg-gray-50">
            <Menu className="w-5 h-5" />
          </Button>
        </SheetTrigger>
        <SheetContent side="right" className="w-80 bg-white">
          <div className="flex flex-col h-full">
            {/* Header */}
            <div className="flex items-center justify-between pb-6 border-b">
              <div className="flex items-center gap-3">
                <img
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/%28NOBG%29%20AA%20Logo-oaF5fscGdo6EwS64YDjvAwwasbukcM.png"
                  alt="Amir Automation"
                  className="h-10 w-auto"
                />
                <span className="font-bold text-lg">Amir Automation</span>
              </div>
            </div>

            {/* Navigation Links */}
            <nav className="flex-1 py-6">
              <div className="space-y-4">
                <SheetClose asChild>
                  <Link
                    href="/"
                    className="flex items-center gap-3 p-3 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <span className="font-medium">Home</span>
                  </Link>
                </SheetClose>

                <SheetClose asChild>
                  <Link
                    href="/consultation"
                    className="flex items-center gap-3 p-3 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <span className="font-medium">Consultation</span>
                  </Link>
                </SheetClose>

                <SheetClose asChild>
                  <Link
                    href="/contact"
                    className="flex items-center gap-3 p-3 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <span className="font-medium">Contact Us</span>
                  </Link>
                </SheetClose>

                <div className="border-t pt-4 mt-4">
                  <SheetClose asChild>
                    <Link
                      href="/privacy-policy"
                      className="flex items-center gap-3 p-3 text-gray-500 hover:bg-gray-100 rounded-lg transition-colors text-sm"
                    >
                      <span>Privacy Policy</span>
                    </Link>
                  </SheetClose>

                  <SheetClose asChild>
                    <Link
                      href="/terms-of-service"
                      className="flex items-center gap-3 p-3 text-gray-500 hover:bg-gray-100 rounded-lg transition-colors text-sm"
                    >
                      <span>Terms of Service</span>
                    </Link>
                  </SheetClose>
                </div>
              </div>
            </nav>

            {/* CTA Button */}
            <div className="border-t pt-6">
              <SheetClose asChild>
                <a
                  href={process.env.NEXT_PUBLIC_CALENDLY_URL || "https://calendly.com/your-username/30min"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full"
                >
                  <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3">
                    Book Free Consultation
                  </Button>
                </a>
              </SheetClose>
            </div>

            {/* Contact Info */}
            <div className="pt-4 text-center text-sm text-gray-500">
              <p>amir@amirautomation.com</p>
              <p>Sun-Thu 9AM-5PM Cairo Time</p>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  )
}
