/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import router from '@adonisjs/core/services/router'
import { middleware } from './kernel.js'

// Public routes
router.get('/', async ({ view }) => {
  return view.render('pages/home')
}).as('home')

router.get('/about', async ({ view }) => {
  return view.render('pages/about')
}).as('about')

// Auth routes
const AuthController = () => import('#controllers/auth_controller')

router.get('/login', [AuthController, 'showLogin']).as('auth.login.show')
router.post('/login', [AuthController, 'login']).as('auth.login')
router.get('/register', [AuthController, 'showRegister']).as('auth.register.show')
router.post('/register', [AuthController, 'register']).as('auth.register')
router.post('/logout', [AuthController, 'logout']).as('auth.logout')

// Protected routes (require auth)
const TodosController = () => import('#controllers/todos_controller')

router
  .group(() => {
  router.resource('todos', TodosController).as('todos')
  // Accept form POST to /todos/:id for browsers that send _method but no method-override middleware
  router.post('/todos/:id', [TodosController, 'update']).as('todos.update')
  })
  .use(middleware.auth())