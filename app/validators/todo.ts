import vine from '@vinejs/vine'

export const createTodoValidator = vine.compile(
  vine.object({
    title: vine.string().minLength(3).maxLength(255),
    description: vine.string().maxLength(1000).optional(),
    isCompleted: vine.boolean().optional(),
  })
)

export const updateTodoValidator = vine.compile(
  vine.object({
    title: vine.string().minLength(3).maxLength(255).optional(),
    description: vine.string().maxLength(1000).optional(),
    isCompleted: vine.boolean().optional(),
  })
)
