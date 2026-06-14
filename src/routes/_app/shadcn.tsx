import { ModeToggle } from '@/components/mode-toggle'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_app/shadcn')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div className="flex items-center justify-center gap-3">
      <h1>Welcome to my shadcn Site!</h1>
      <ModeToggle />
    </div>
  )
}
