import { createFileRoute } from '@tanstack/react-router'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export const Route = createFileRoute('/_app/search')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div className="flex flex-col w-full items-center pt-10 space-y-10">
      <h1 className="text-4xl font-semibold">Search</h1>
      <div className="grid w-full max-w-sm items-center gap-3">
        <Input
          id="search"
          placeholder="Search player or team..."
          className="max-w-sm"
        />
      </div>
      <div className="flex flex-col w-full">
        <h3 className="border-b mr-10 text-slate-400">Details</h3>
        <div className="flex gap-4">
          <Card className="w-full max-w-sm mt-8">
            <CardHeader>
              <CardTitle className="text-xl">Player</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-3 text-sm">
              <p>Name: Luis Malagon</p>
              <p>Position: GK</p>
            </CardContent>
          </Card>
          <Card className="w-full max-w-sm mt-8">
            <CardHeader>
              <CardTitle className="text-xl">Team</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-3 text-sm">
              <p className="font-bold">Club América</p>
            </CardContent>
          </Card>
          <Card className="w-full max-w-sm mt-8">
            <CardHeader>
              <CardTitle className="text-xl">Upcoming Schedule</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-3 text-sm">
              <p className="font-bold">Club América</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
