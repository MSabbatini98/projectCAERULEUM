'use client'

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from 'next/navigation'
import { Goblin_One } from "next/font/google"
import CustomizedSwitches from "@/components/Header/modes"

import "@/components/styles/header.scss"

const font_header = Goblin_One({
    subsets: ['latin'],
    weight: ['400']
})

// CHANGED: flags are listed once and reused by desktop and mobile
const LANGUAGES = [
    { code: "it", label: "Italiano", src: "/media/header/flags/flag-italy.avif" },
    { code: "en", label: "English",  src: "/media/header/flags/flag-united-kingdom.avif" },
    { code: "fr", label: "Français", src: "/media/header/flags/flag-france.avif" },
    { code: "de", label: "Deutsch",  src: "/media/header/flags/flag-germany.avif" },
]

// CHANGED: title and color in one place
// FIXED: the color used "/contact" instead of "/contacts"
const PAGES: Record<string, { title: string, color: string }> = {
    "/curriculum": { title: "Curriculum", color: "blue_5" },
    "/projects":   { title: "Progetti",   color: "blue_4" },
    "/about":      { title: "Su di me",   color: "blue_2" },
    "/contacts":   { title: "Contatti",   color: "blue_1" },
}

export default function Header() {
    const pathname = usePathname()
    const isHome = pathname === '/'
    const page = PAGES[pathname]

    // NEW: selected language and mobile language menu
    const [language, setLanguage] = useState(LANGUAGES[0])
    const [langOpen, setLangOpen] = useState(false)
    const langRef = useRef<HTMLDivElement>(null)

    // NEW: close the language menu when the page changes
    useEffect(() => {
        setLangOpen(false)
    }, [pathname])

    // NEW: close it when clicking or tapping outside
    useEffect(() => {
        const closeOutside = (e: PointerEvent) => {
            if (!langRef.current?.contains(e.target as Node)) setLangOpen(false)
        }
        document.addEventListener("pointerdown", closeOutside)
        return () => document.removeEventListener("pointerdown", closeOutside)
    }, [])

    const logo = (
        <Link href="/">
            <Image src="/media/LOGO.avif" width={350} height={120} alt="CAERULEUM logo" />
        </Link>
    )

    return (
        // FIXED: unknown routes no longer get the class "undefined"
        <div className={`header ${isHome ? "header_hp" : page?.color ?? ""}`}>

            {/* HOMEPAGE */}
           
            {isHome ? (
                <>
                    <div className="languages">
                        {LANGUAGES.map((lang) => (
                            <div className="singleFlag" key={lang.code}>
                                <Image
                                    className={lang.code === language.code ? "active" : ""}
                                    src={lang.src}
                                    alt={lang.label}
                                    width={46}
                                    height={46}
                                />
                            </div>
                        ))}
                    </div>
                    <div className="logoHp">{logo}</div>
                    <div className="modesHp">
                        <CustomizedSwitches />
                    </div>
                </>
            ) : (
            <>

            {/* NOT HOMEPAGE */}
                    <div className="logo">{logo}</div>
                    <div className={`page_title ${font_header.className}`}>
                        {page && <h1 className={`header_title ${page.color}`}>{page.title}</h1>}
                    </div>
                    <div className="singleMode">
                        <Image src="/media/header/mode-sun.avif" width={100} height={100} alt="sun icon" />
                    </div>
                    <div className="singleFlag singleLanguage">
                        <Image className="active" src={language.src} alt={language.label} width={62} height={62} />
                    </div>
                </>
            )}

            {/*  MOBILE HOMEPAGE */}
            <div className="headerMobile">
                <div className="langMenu" ref={langRef}>
                    <button
                        type="button"
                        className="iconButton"
                        onClick={() => setLangOpen(!langOpen)}
                        aria-expanded={langOpen}
                        aria-label="Choose language"
                    >
                        <Image src={language.src} alt="" width={44} height={44} />
                    </button>

                    <ul className={`langList ${langOpen ? "open" : ""}`}>
                        {LANGUAGES.map((lang) => (
                            <li key={lang.code}>
                                <button
                                    type="button"
                                    aria-pressed={lang.code === language.code}
                                    onClick={() => {
                                        setLanguage(lang)
                                        setLangOpen(false)
                                    }}
                                >
                                    <Image src={lang.src} alt="" width={32} height={32} />
                                    {lang.label}
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="logoMobile">{logo}</div>

                {/* sun by default, mode switching to be added later */}
                <button type="button" className="iconButton modeButton" aria-label="Change mode">
                    <Image src="/media/header/mode-sun.avif" alt="" width={48} height={48} />
                </button>
            </div>
        </div>
    )
}