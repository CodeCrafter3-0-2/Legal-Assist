import { Scale, Menu } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

const legalTopics = [
  { name: 'Employment Law', href: '#' },
  { name: 'Tenant Rights', href: '#' },
  { name: 'Family Law', href: '#' },
  { name: 'Consumer Rights', href: '#' },
  { name: 'Small Claims', href: '#' },
  { name: 'Contracts', href: '#' },
]

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4 md:px-6">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center">
            <Scale className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="font-semibold text-lg text-foreground">Legal Assist</span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          {legalTopics.slice(0, 4).map((topic) => (
            <a
              key={topic.name}
              href={topic.href}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              {topic.name}
            </a>
          ))}
          <Button variant="outline" size="sm">
            Find a Lawyer
          </Button>
        </nav>

        {/* Mobile Navigation */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild className="md:hidden">
            <Button variant="ghost" size="icon">
              <Menu className="w-5 h-5" />
              <span className="sr-only">Open menu</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            {legalTopics.map((topic) => (
              <DropdownMenuItem key={topic.name}>
                {topic.name}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}