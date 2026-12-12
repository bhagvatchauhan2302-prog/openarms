import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import FormField from '../components/FormField.jsx'
import Button from '../components/Button.jsx'
import { logInSchema } from '../lib/validation.js'
import { logIn, friendlyError } from '../lib/auth.js'

export default function LogIn() {
  const navigate = useNavigate()
  const location = useLocation()
  const [serverError, setServerError] = useState('')
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(logInSchema) })

  async function onSubmit(values) {
    setServerError('')
    try {
      await logIn(values)
      navigate(location.state?.from ?? '/profile')
    } catch (error) {
      setServerError(friendlyError(error))
    }
  }

  return (
    <section className="mx-auto max-w-md">
      <h1 className="mb-6 text-2xl font-bold">Log in</h1>
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <FormField
          label="Email"
          id="email"
          type="email"
          autoComplete="email"
          error={errors.email?.message}
          {...register('email')}
        />
        <FormField
          label="Password"
          id="password"
          type="password"
          autoComplete="current-password"
          error={errors.password?.message}
          {...register('password')}
        />
        {serverError && (
          <p role="alert" className="mb-4 text-red-700">
            {serverError}
          </p>
        )}
        <Button type="submit" disabled={isSubmitting} className="w-full">
          {isSubmitting ? 'Logging in…' : 'Log in'}
        </Button>
      </form>
      <p className="mt-4 text-sm">
        <Link to="/reset-password" className="text-teal-700 underline">
          Forgot your password?
        </Link>
      </p>
      <p className="mt-2 text-sm">
        New to OpenArms?{' '}
        <Link to="/signup" className="text-teal-700 underline">
          Create an account
        </Link>
      </p>
    </section>
  )
}
