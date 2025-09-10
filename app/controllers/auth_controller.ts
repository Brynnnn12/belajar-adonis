import type { HttpContext } from '@adonisjs/core/http'
import User from '#models/user'
import { registerValidator, loginValidator } from '#validators/auth'

export default class AuthController {
  async showLogin({ view }: HttpContext) {
    return view.render('auth/login')
  }

  async login({ request, response, auth, session }: HttpContext) {
    const { email, password, rememberMe } = await request.validateUsing(loginValidator)

    try {
      await auth.use('web').attempt(email, password, rememberMe)
      session.flash('success', 'Logged in successfully!')
      return response.redirect().toRoute('todos.index')
    } catch {
      session.flash('errors', { email: 'Invalid credentials' })
      return response.redirect().back()
    }
  }

  async showRegister({ view }: HttpContext) {
    return view.render('auth/register')
  }

  async register({ request, response, auth, session }: HttpContext) {
    const payload = await request.validateUsing(registerValidator)

    try {
      const user = await User.create(payload)
      await auth.use('web').login(user)
      
      session.flash('success', 'Account created successfully!')
      return response.redirect().toRoute('todos.index')
    } catch (error) {
      session.flash('errors', { email: 'Email already exists' })
      return response.redirect().back()
    }
  }

  async logout({ response, auth, session }: HttpContext) {
    await auth.use('web').logout()
    session.flash('success', 'Logged out successfully!')
    return response.redirect().toRoute('auth.login.show')
  }
}