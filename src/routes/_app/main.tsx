import { Button } from '@/components/ui/button'
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from '@/components/ui/card'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_app/main')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div className="flex w-full flex-col items-center">
      <h1 className="pt-10 text-4xl font-semibold">LeagueOne</h1>
      <div className="flex w-full justify-center gap-4">
        <Card className="mt-10 w-full max-w-sm">
          <CardHeader>
            <CardTitle>Metrics</CardTitle>
            <CardDescription>Some metrics here</CardDescription>
          </CardHeader>
          <CardContent>
            <p>Metrics content</p>
          </CardContent>
          <CardFooter className="flex-col gap-2">
            <Button variant={'link'} className="w-full">
              View Details
            </Button>
            <Button variant={'outline'} className="w-full">
              Export
            </Button>
          </CardFooter>
        </Card>
        <Card className="mt-10 w-full max-w-sm">
          <CardHeader>
            <CardTitle>Metrics</CardTitle>
            <CardDescription>Some metrics here</CardDescription>
          </CardHeader>
          <CardContent>
            <p>Metrics content</p>
          </CardContent>
          <CardFooter className="flex-col gap-2">
            <Button variant={'link'} className="w-full">
              View Details
            </Button>
            <Button variant={'outline'} className="w-full">
              Export
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  )
}
