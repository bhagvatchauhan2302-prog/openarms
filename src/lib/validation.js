// Form rules for EX-01. Kept separate from the screens so they can be unit tested.
import { z } from 'zod'

export const passwordRule = z
  .string()
  .min(8, 'Use at least 8 characters')
  .regex(/[a-z]/, 'Add a lower-case letter')
  .regex(/[A-Z]/, 'Add a capital letter')
  .regex(/[0-9]/, 'Add a number')

export const signUpSchema = z
  .object({
    name: z.string().trim().min(2, 'Enter your name'),
    email: z.string().trim().email('Enter a valid email address'),
    password: passwordRule,
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  })

export const logInSchema = z.object({
  email: z.string().trim().email('Enter a valid email address'),
  password: z.string().min(1, 'Enter your password'),
})

export const resetSchema = z.object({
  email: z.string().trim().email('Enter a valid email address'),
})
