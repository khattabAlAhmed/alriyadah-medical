"use client"

import { useTheme } from "next-themes"
import { Button } from "./ui/button"
import { MoonIcon, SunIcon } from "lucide-react"
import { AnimatedThemeToggler } from "./ui/animated-theme-toggler"

export default function ModeToggler() {
  const { theme, setTheme } = useTheme()

  return (

    <AnimatedThemeToggler className="cursor-pointer"  />

    

  )
}