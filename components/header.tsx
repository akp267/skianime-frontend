"use client"

import { Search, ShuffleIcon as Random, Users } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import Image from "next/image"

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#1a1927]/80 backdrop-blur-sm">
      <div className="container mx-auto px-4 h-16 flex items-center gap-4">
        <Link href="/" className="flex items-center gap-2">
          <h1 className="text-2xl font-bold text-pink-500">AniWorld</h1>
        </Link>

        <div className="flex-1 max-w-xl relative">
          <Input type="search" placeholder="Search anime..." className="w-full bg-gray-800/50 border-gray-700" />
          <Button size="icon" className="absolute right-1 top-1">
            <Search className="h-4 w-4" />
          </Button>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm">
            Watch2gether
          </Button>
          <Button variant="ghost" size="sm">
            <Random className="h-4 w-4 mr-2" />
            Random
          </Button>
          <Button variant="ghost" size="sm">
            <Users className="h-4 w-4 mr-2" />
            Community
          </Button>
          <select className="bg-transparent border-none outline-none">
            <option value="en">EN</option>
            <option value="jp">JP</option>
          </select>
          <Button variant="default" className="bg-pink-500 hover:bg-pink-600">
            Login
          </Button>
        </div>
      </div>
    </header>
  )
}

