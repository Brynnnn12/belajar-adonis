import Todo from '#models/todo'
import type { HttpContext } from '@adonisjs/core/http'
import { createTodoValidator, updateTodoValidator } from '#validators/todo'
import session from '#config/session'

export default class TodosController {
  async index({ auth, view }: HttpContext) {
    const user = auth.user!
    const todos = await Todo.query().where('user_id', user.id).orderBy('created_at', 'desc')
    return view.render('pages/todos/index', { todos })
  }

  async create({ view }: HttpContext) {
    return view.render('pages/todos/create')
  }

  async store({ auth, request, response, session }: HttpContext) {
    const user = auth.user!
    const payload = await request.validateUsing(createTodoValidator)
    
    await Todo.create({ ...payload, userId: user.id })
    
    session.flash('success', 'Todo created successfully!')
    return response.redirect().toRoute('todos.index')
  }

  async show({ auth, params, view, response }: HttpContext) {
    const user = auth.user!
    const todo = await Todo.query()
      .where('id', params.id)
      .andWhere('user_id', user.id)
      .first()

    if (!todo) {    
      session.flash('error', 'Todo not found!')
      return response.redirect().toRoute('todos.index')
    }

    return view.render('pages/todos/show', { todo })
  }

  async edit({ auth, params, view, response, session }: HttpContext) {
    const user = auth.user!
    const todo = await Todo.query()
      .where('id', params.id)
      .andWhere('user_id', user.id)
      .first()

    if (!todo) {
      session.flash('error', 'Todo not found!')
      return response.redirect().toRoute('todos.index')
    }

    return view.render('pages/todos/edit', { todo })
  }

  async update({ auth, params, request, response, session }: HttpContext) {
    const user = auth.user!
    const todo = await Todo.query()
      .where('id', params.id)
      .andWhere('user_id', user.id)
      .first()

    if (!todo) {
      session.flash('error', 'Todo not found!')
      return response.redirect().toRoute('todos.index')
    }

    const payload = await request.validateUsing(updateTodoValidator)
    todo.merge(payload)
    await todo.save()

    session.flash('success', 'Todo updated successfully!')
    return response.redirect().toRoute('todos.show', { id: todo.id })
  }

  async destroy({ auth, params, response, session }: HttpContext) {
    const user = auth.user!
    const todo = await Todo.query()
      .where('id', params.id)
      .andWhere('userId', user.id)
      .first()

    if (!todo) {
      session.flash('error', 'Todo not found!')
      return response.redirect().toRoute('todos.index')
    }

    await todo.delete()
    session.flash('success', 'Todo deleted successfully!')
    return response.redirect().toRoute('todos.index')
  }
}