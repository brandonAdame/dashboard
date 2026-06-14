import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { createFileRoute } from '@tanstack/react-router'
import { z } from 'zod'
import { useForm } from '@tanstack/react-form'
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Label } from '@/components/ui/label'
import { PhoneInput } from '@/components/ui/phone-input'
import { toast } from 'sonner'
import { Spinner } from '@/components/ui/spinner'

export const Route = createFileRoute('/create-profile')({
  component: RouteComponent,
})

enum AccountType {
  PLAYER = 'player',
  TEAM_ADMIN = 'team_admin',
}

const formSchema = z.object({
  name: z.string().min(2),
  email: z.email(),
  phoneNumber: z.e164(),
  accountType: z.enum([AccountType.PLAYER, AccountType.TEAM_ADMIN]),
  teamCode: z.string(),
})

function RouteComponent() {
  const form = useForm({
    defaultValues: {
      name: '',
      email: '',
      phoneNumber: '',
      accountType: AccountType.PLAYER,
      teamCode: '',
    },
    validators: {
      onChange: formSchema,
    },
    onSubmit: ({ value }) => {
      toast.info(`${JSON.stringify(value)}`)
    },
  })

  return (
    <div className="flex min-h-screen w-full items-center justify-center">
      <Card className="w-full max-w-xl">
        <CardHeader>
          <CardTitle>Create Profile</CardTitle>
          <CardDescription>Create a user profile for LeagueOne</CardDescription>
        </CardHeader>
        <CardContent>
          <form
            id="create-profile-form"
            onSubmit={(e) => {
              e.preventDefault()
              form.handleSubmit()
            }}
          >
            <FieldGroup>
              <form.Field
                name="name"
                children={(field) => {
                  const isInvalid =
                    field.state.meta.isTouched && !field.state.meta.isValid

                  return (
                    <Field>
                      <FieldLabel htmlFor={field.name}>Name</FieldLabel>
                      <Input
                        id={field.name}
                        name={field.name}
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(e) => field.handleChange(e.target.value)}
                        aria-invalid={isInvalid}
                        type="text"
                        placeholder="Enter your name"
                        autoComplete="off"
                        required
                      />
                      {isInvalid && (
                        <FieldError errors={field.state.meta.errors} />
                      )}
                    </Field>
                  )
                }}
              />
              <div className="grid grid-cols-2 gap-4">
                <form.Field
                  name="email"
                  children={(field) => {
                    const isInvalid =
                      field.state.meta.isTouched && !field.state.meta.isValid
                    return (
                      <Field>
                        <FieldLabel htmlFor={field.name}>Email</FieldLabel>
                        <Input
                          id={field.name}
                          name={field.name}
                          value={field.state.value}
                          onBlur={field.handleBlur}
                          onChange={(e) => field.handleChange(e.target.value)}
                          aria-invalid={isInvalid}
                          type="email"
                          placeholder="Enter your email"
                          autoComplete="off"
                          required
                        />
                        {isInvalid && (
                          <FieldError errors={field.state.meta.errors} />
                        )}
                      </Field>
                    )
                  }}
                />
                <form.Field
                  name="phoneNumber"
                  children={(field) => {
                    const isInvalid =
                      field.state.meta.isTouched && !field.state.meta.isValid
                    return (
                      <Field>
                        <FieldLabel htmlFor={field.name}>
                          Phone Number
                        </FieldLabel>
                        <PhoneInput
                          placeholder="Enter a phone number"
                          defaultCountry="US"
                          value={field.state.value}
                          onChange={(e) => field.handleChange(e)}
                          countrySelectProps={{
                            disabled: true,
                          }}
                        />
                        {isInvalid && (
                          <FieldError>Invalid phone number</FieldError>
                        )}
                      </Field>
                    )
                  }}
                />
              </div>
              <form.Field
                name="accountType"
                children={(field) => {
                  return (
                    <Field>
                      <Label htmlFor={field.name}>Account Type</Label>
                      <RadioGroup
                        defaultValue={AccountType.PLAYER}
                        onValueChange={(value) => {
                          console.log(
                            'setting value :>> ',
                            value as AccountType,
                          )
                          field.handleChange(value as AccountType)
                        }}
                      >
                        <div className="flex items-center gap-3">
                          <RadioGroupItem
                            value={AccountType.PLAYER}
                            id={`${field.name}-player-r1`}
                          />
                          <Label htmlFor={`${field.name}-player-r1`}>
                            Player
                          </Label>
                        </div>
                        <div className="flex items-center gap-3">
                          <RadioGroupItem
                            value={AccountType.TEAM_ADMIN}
                            id={`${field.name}-team-admin-r2`}
                          />
                          <Label htmlFor={`${field.name}-team-admin-r2`}>
                            Team Admin
                          </Label>
                        </div>
                      </RadioGroup>
                      {field.state.meta.errors.length > 0 && (
                        <FieldError errors={field.state.meta.errors} />
                      )}
                    </Field>
                  )
                }}
              />
              <form.Field
                name="teamCode"
                children={(field) => {
                  const isInvalid =
                    field.state.meta.isTouched && !field.state.meta.isValid
                  return (
                    <Field>
                      <FieldLabel htmlFor={field.name}>Team Code</FieldLabel>
                      <Input
                        id={field.name}
                        name={field.name}
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(e) => field.handleChange(e.target.value)}
                        aria-invalid={isInvalid}
                        type="text"
                        placeholder="Enter a team code"
                        autoComplete="off"
                      />
                      {isInvalid && (
                        <FieldError errors={field.state.meta.errors} />
                      )}
                    </Field>
                  )
                }}
              />
            </FieldGroup>
          </form>
        </CardContent>
        <CardFooter>
          <Field orientation={'horizontal'}>
            <Button
              type="submit"
              disabled={
                form.state.isSubmitting ||
                !form.state.canSubmit ||
                !form.state.isDirty
              }
              form="create-profile-form"
            >
              {form.state.isSubmitting && <Spinner data-icon="inline-start" />}
              Sign Up
            </Button>
            <Button
              type="reset"
              onClick={(e) => {
                e.preventDefault()
                form.reset()
              }}
            >
              Reset
            </Button>
          </Field>
        </CardFooter>
      </Card>
    </div>
  )
}
