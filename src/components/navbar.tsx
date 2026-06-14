import { Button } from './ui/button'

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 flex h-20 items-center justify-between border-b px-3">
      <span>LeagueOne</span>
      <div className="flex items-center gap-2">
        <Button variant={'ghost'}>Sign in</Button>
        <Button variant={'default'}>Create Profile</Button>
      </div>
    </nav>
  )
}
