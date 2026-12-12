import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link } from 'react-router-dom'
import FormField from '../components/FormField.jsx'
import Button from '../components/Button.jsx'
import { resetSchema } from '../lib/validation.js'
import { resetPassword } from '../lib/auth.js'

export default function ResetPassword() {
  const [sent, setSent] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(resetSchema) })

  async function onSubmit(values) {
    try {
      await resetPassword(values)
    } catch {
      // Same message either way, so the page does not reveal which emails have accounts.
    }
    setSent(true)
  }

  return (
    <section className="mx-auto max-w-md">
      <h1 className="mb-6 text-2xl font-bold">Reset your password</h1>
      {sent ? (
        <p role="status">If an account exists for that email, a reset link is on its way.</p>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <FormField
            label="Email"
            id="email"
            type="email"
            autoComplete="email"
            error={errors.email?.message}
            {...register('email')}
          />
          <Button type="submit" disabled={isSubmitting} className="w-full">
            Send reset link
          </Button>
        </form>
      )}
      <p className="mt-4 text-sm">
        <Link to="/login" className="text-teal-700 underline">
          Back to log in
        </Link>
      </p>
    </section>
  )
}
