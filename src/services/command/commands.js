import { CustomerCommand } from './CustomerCommand'

export class AddCommand extends CustomerCommand {
  async execute() {
    return this.apiService.save(this.payload)
  }
}

export class EditCommand extends CustomerCommand {
  async execute() {
    const { id, ...data } = this.payload
    return this.apiService.update(id, data)
  }
}

export class DeleteCommand extends CustomerCommand {
  async execute() {
    return this.apiService.delete(this.payload.id)
  }
}

/** 调用者：与具体命令解耦 */
export class CommandInvoker {
  async invoke(command) {
    return command.execute()
  }
}

export const commandInvoker = new CommandInvoker()
