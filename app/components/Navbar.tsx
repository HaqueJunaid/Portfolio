"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react"
import { ArrowUpRight, Mail, Menu, X } from "lucide-react"
import { motion } from "motion/react"
import { useLenis } from "lenis/react"
import { usePreloaderReady } from "./MotionProvider"
import Dot from "./ui/Dot"
import { NAV_LINKS } from "@/app/constants"
import type { NavLinkItem, PillStyle } from "@/app/types"

const Navbar = () => {
    const pathname = usePathname()
    const isReady = usePreloaderReady()
    const lenis = useLenis()
    const navRef = useRef<HTMLElement | null>(null)
    const linkRefs = useRef<(HTMLAnchorElement | null)[]>([])
    const hasMeasuredRef = useRef(false)
    const [activeSectionId, setActiveSectionId] = useState<string | null>(null)
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

    const [pill, setPill] = useState<PillStyle>({
        left: 0,
        top: 0,
        width: 0,
        height: 0,
        ready: false,
        animate: false,
    })

    // Highlight matching section while scrolling on "/", or match route pathname elsewhere
    const activeIndex =
        pathname === "/"
            ? activeSectionId
                ? NAV_LINKS.findIndex((item) => item.sectionId === activeSectionId)
                : 0
            : NAV_LINKS.findIndex(
                  (item) =>
                      item.link !== "/" &&
                      !item.link.startsWith("/#") &&
                      (pathname === item.link || pathname.startsWith(`${item.link}/`))
              )

    const updatePill = useCallback((animate: boolean) => {
        if (activeIndex < 0) {
            setPill((prev) => ({ ...prev, ready: false }))
            return
        }

        const activeEl = linkRefs.current[activeIndex]
        if (!activeEl || activeEl.offsetWidth === 0) return

        setPill({
            left: activeEl.offsetLeft,
            top: activeEl.offsetTop,
            width: activeEl.offsetWidth,
            height: activeEl.offsetHeight,
            ready: true,
            animate,
        })
    }, [activeIndex])

    useLayoutEffect(() => {
        const shouldAnimate = hasMeasuredRef.current
        updatePill(shouldAnimate)
        if (activeIndex >= 0) {
            hasMeasuredRef.current = true
        }
    }, [activeIndex, updatePill])

    useEffect(() => {
        const navEl = navRef.current
        if (!navEl) return

        const handleResize = () => updatePill(false)
        const observer = new ResizeObserver(handleResize)
        observer.observe(navEl)

        document.fonts?.ready.then(() => updatePill(false))

        return () => observer.disconnect()
    }, [updatePill])

    useEffect(() => {
        if (pathname !== "/") return

        const sectionIds = NAV_LINKS.map((item) => item.sectionId).filter(
            (id): id is string => Boolean(id)
        )

        const handleScrollTop = () => {
            if (window.scrollY < 160) {
                setActiveSectionId(null)
            }
        }

        const intersectionObserver = new IntersectionObserver(
            (entries) => {
                if (window.scrollY < 160) {
                    setActiveSectionId(null)
                    return
                }
                const visible = entries.find((entry) => entry.isIntersecting)
                if (visible?.target?.id) {
                    setActiveSectionId(visible.target.id)
                }
            },
            { rootMargin: "-35% 0px -50% 0px", threshold: 0 }
        )

        sectionIds.forEach((id) => {
            const el = document.getElementById(id)
            if (el) intersectionObserver.observe(el)
        })

        window.addEventListener("scroll", handleScrollTop, { passive: true })

        return () => {
            intersectionObserver.disconnect()
            window.removeEventListener("scroll", handleScrollTop)
        }
    }, [pathname])

    // Lock body scroll & Lenis, handle Escape key, and auto-close mobile menu when resizing to desktop
    useEffect(() => {
        if (!mobileMenuOpen) return

        document.body.style.overflow = "hidden"
        lenis?.stop()

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                setMobileMenuOpen(false)
            }
        }

        const mq = window.matchMedia("(min-width: 768px)")
        const handleMediaChange = (e: MediaQueryListEvent) => {
            if (e.matches) {
                setMobileMenuOpen(false)
            }
        }

        window.addEventListener("keydown", handleKeyDown)
        mq.addEventListener("change", handleMediaChange)

        return () => {
            document.body.style.overflow = ""
            if (isReady) {
                lenis?.start()
            }
            window.removeEventListener("keydown", handleKeyDown)
            mq.removeEventListener("change", handleMediaChange)
        }
    }, [mobileMenuOpen, isReady, lenis])

    const scrollToTarget = (target: number | HTMLElement) => {
        if (lenis) {
            lenis.start()
            lenis.scrollTo(target, {
                offset: typeof target === "number" ? 0 : -96,
                force: true,
            })
            return
        }

        if (typeof target === "number") {
            window.scrollTo({ top: target, behavior: "smooth" })
        } else {
            target.scrollIntoView({ behavior: "smooth" })
        }
    }

    const handleNavClick = (
        e: React.MouseEvent<HTMLAnchorElement>,
        item: NavLinkItem
    ) => {
        setMobileMenuOpen(false)

        if (pathname !== "/") return

        if (item.link === "/") {
            e.preventDefault()
            setActiveSectionId(null)
            scrollToTarget(0)
            return
        }

        if (item.link.startsWith("/#") && item.sectionId) {
            const target = document.getElementById(item.sectionId)
            if (target) {
                e.preventDefault()
                setActiveSectionId(item.sectionId)
                scrollToTarget(target)
            }
        }
    }

    const handleBrandClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
        setMobileMenuOpen(false)
        if (pathname === "/") {
            e.preventDefault()
            setActiveSectionId(null)
            scrollToTarget(0)
        }
    }

    const handleContactClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
        setMobileMenuOpen(false)
        const contactEl = document.getElementById("contact")
        if (contactEl) {
            e.preventDefault()
            scrollToTarget(contactEl)
        }
    }

    return (
        <>
            <header className="sticky top-0 z-50 w-full px-3 sm:px-4 py-3 sm:py-4 bg-surface/95 backdrop-blur-sm border-b-2 border-[#e0dddc]">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: isReady ? 1 : 0 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="w-[94%] sm:w-[90%] mx-auto flex items-center justify-between gap-4 md:gap-10"
                >
                    {/* Left: Brand + Desktop Nav */}
                    <div className="flex items-center gap-6">
                        <Link
                            href="/"
                            onClick={handleBrandClick}
                            className="flex items-center gap-3 shrink-0"
                        >
                            <span className="inline-block bg-stone-900 size-2.5 rounded-full" />
                            <span className="text-stone-900 font-mono text-sm tracking-wide">
                                JUNAID.DEV
                            </span>
                        </Link>

                        <nav
                            ref={navRef}
                            aria-label="Primary"
                            className="hidden md:flex relative items-center gap-1 lg:gap-2"
                        >
                            {pill.ready && (
                                <span
                                    aria-hidden="true"
                                    style={{
                                        transform: `translate3d(${pill.left}px, ${pill.top}px, 0)`,
                                        width: `${pill.width}px`,
                                        height: `${pill.height}px`,
                                    }}
                                    className={`absolute top-0 left-0 rounded-md bg-yellow-300 pointer-events-none ${pill.animate
                                        ? "transition-[transform,width,height] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
                                        : ""
                                        }`}
                                />
                            )}

                            {NAV_LINKS.map((item, index) => {
                                const isActive = index === activeIndex
                                return (
                                    <Link
                                        key={item.link}
                                        href={item.link}
                                        ref={(el) => {
                                            linkRefs.current[index] = el
                                        }}
                                        onClick={(e) => handleNavClick(e, item)}
                                        aria-current={isActive ? "page" : undefined}
                                        className={`relative z-10 px-4 py-1.5 rounded-md font-mono text-sm uppercase tracking-wide transition-colors duration-200 ${isActive
                                            ? `${!pill.ready ? "bg-yellow-300 " : ""}text-stone-900`
                                            : "text-stone-600 hover:text-stone-900"
                                            }`}
                                    >
                                        {item.label}
                                    </Link>
                                )
                            })}
                        </nav>
                    </div>

                    {/* Right: Dots + Desktop Contact / Mobile Hamburger */}
                    <div className="flex items-center gap-3 sm:gap-4">
                        <div className="flex gap-1.5">
                            <Dot color="green" />
                            <Dot color="yellow" />
                            <Dot color="red" />
                        </div>

                        <a
                            href="#contact"
                            onClick={handleContactClick}
                            className="hidden md:inline-flex group items-center gap-2.5 bg-primary text-surface px-3.5 py-2 rounded-[3px] border border-primary font-mono text-xs uppercase tracking-wide transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[3px_3px_0_#ea580c]"
                        >
                            <span className="size-5 rounded-[2px] bg-[#2563eb] text-white flex items-center justify-center shrink-0">
                                <Mail className="size-3" aria-hidden="true" />
                            </span>
                            <span>Contact</span>
                            <ArrowUpRight
                                className="size-3.5 text-stone-300 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                                aria-hidden="true"
                            />
                        </a>

                        {/* Mobile Menu Toggle Button */}
                        <button
                            type="button"
                            aria-label="Open navigation menu"
                            aria-expanded={mobileMenuOpen}
                            aria-controls="mobile-nav-overlay"
                            onClick={() => setMobileMenuOpen((prev) => !prev)}
                            className="md:hidden inline-flex items-center justify-center bg-primary text-surface px-3 py-2 rounded-[3px] border border-primary font-mono text-xs uppercase tracking-wide cursor-pointer touch-manipulation transition-transform active:scale-95"
                        >
                            <Menu className="size-4" aria-hidden="true" />
                        </button>
                    </div>
                </motion.div>
            </header>

            {/* Full-Screen Mobile Navigation Overlay */}
            {mobileMenuOpen && (
                <div
                    id="mobile-nav-overlay"
                    role="dialog"
                    aria-modal="true"
                    aria-label="Mobile navigation"
                    style={{
                        zIndex: 9999,
                        backgroundColor: "#faf9f6",
                        animation: "mobile-menu-in 220ms cubic-bezier(0.22, 1, 0.36, 1)",
                    }}
                    className="fixed inset-0 md:hidden flex flex-col justify-between"
                >
                    {/* Overlay Top Bar */}
                    <div className="w-full px-3 sm:px-4 py-3 sm:py-4 border-b-2 border-[#e0dddc] bg-[#faf9f6]">
                        <div className="w-[94%] sm:w-[90%] mx-auto flex items-center justify-between gap-4">
                            <div className="flex items-center gap-3">
                                <Link
                                    href="/"
                                    onClick={handleBrandClick}
                                    className="flex items-center gap-3"
                                >
                                    <span className="inline-block bg-stone-900 size-2.5 rounded-full" />
                                    <span className="text-stone-900 font-mono text-sm tracking-wide">
                                        JUNAID.DEV
                                    </span>
                                </Link>
                            </div>

                            <button
                                type="button"
                                aria-label="Close navigation menu"
                                onClick={() => setMobileMenuOpen(false)}
                                className="inline-flex items-center justify-center bg-white text-primary px-3 py-2 rounded-[3px] border border-[#d6d3ce] font-mono text-xs uppercase tracking-wide cursor-pointer touch-manipulation hover:border-primary active:scale-95"
                            >
                                <X className="size-4" aria-hidden="true" />
                            </button>
                        </div>
                    </div>

                    {/* Full-Screen Link Stack */}
                    <nav
                        aria-label="Mobile primary"
                        className="w-[94%] sm:w-[90%] mx-auto flex-1 flex flex-col justify-center gap-2 py-6"
                    >
                        <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-stone-400 mb-2">
                            INDEX / SECTIONS
                        </span>

                        <div className="divide-y divide-[#e5e2dc] border-y border-[#e5e2dc]">
                            {NAV_LINKS.map((item, index) => {
                                const isActive = index === activeIndex
                                return (
                                    <Link
                                        key={item.link}
                                        href={item.link}
                                        onClick={(e) => handleNavClick(e, item)}
                                        aria-current={isActive ? "page" : undefined}
                                        className="group py-4 flex items-center justify-between gap-4"
                                    >
                                        <div className="flex items-baseline gap-4">
                                            <span className="font-mono text-xs text-stone-400">
                                                0{index + 1}
                                            </span>
                                            <span
                                                className={`font-head text-4xl uppercase tracking-[0.02em] transition-colors ${
                                                    isActive
                                                        ? "bg-yellow-300 px-2.5 py-0.5 rounded-md text-stone-950"
                                                        : "text-primary group-hover:text-[#ea580c]"
                                                }`}
                                            >
                                                {item.label}
                                            </span>
                                        </div>

                                        <ArrowUpRight
                                            className={`size-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                                                isActive
                                                    ? "text-stone-950"
                                                    : "text-stone-400 group-hover:text-primary"
                                            }`}
                                            aria-hidden="true"
                                        />
                                    </Link>
                                )
                            })}
                        </div>
                    </nav>

                    {/* Overlay Bottom Contact & Status */}
                    <div className="w-full px-3 sm:px-4 py-5 border-t-2 border-[#e0dddc] bg-[#faf9f6]">
                        <div className="w-[94%] sm:w-[90%] mx-auto flex flex-col gap-4">
                            <div className="flex items-center justify-between gap-3">
                                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-emerald-200/85 border border-emerald-300/80 text-emerald-950 font-mono text-[10px] tracking-[0.12em] uppercase">
                                    <span className="relative flex size-2" aria-hidden="true">
                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-600 opacity-60" />
                                        <span className="relative inline-flex rounded-full size-2 bg-emerald-700" />
                                    </span>
                                    AVAILABLE FOR HIRE
                                </span>

                                <span className="font-hand text-lg text-stone-600">
                                    let&apos;s build!
                                </span>
                            </div>

                            <a
                                href="#contact"
                                onClick={handleContactClick}
                                className="w-full inline-flex items-center justify-between bg-primary text-surface px-4 py-3.5 rounded-[3px] border border-primary font-mono text-xs uppercase tracking-wider shadow-[3px_3px_0_#ea580c]"
                            >
                                <span className="inline-flex items-center gap-3">
                                    <span className="size-6 rounded-[2px] bg-[#2563eb] text-white flex items-center justify-center shrink-0">
                                        <Mail className="size-3.5" aria-hidden="true" />
                                    </span>
                                    <span>Contact Me</span>
                                </span>
                                <ArrowUpRight className="size-4 text-stone-300" aria-hidden="true" />
                            </a>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}

export default Navbar
