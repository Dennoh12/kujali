import { AddNoteToBudgetCommand } from './add-note.command';

export interface ICommandHandler<TCommand> {
  execute(command: TCommand): Promise<void>;
}

export interface AddNoteToBudgetResult {
  success: boolean;
  noteId?: string;
  message?: string;
  error?: string;
}

export class AddNoteToBudgetHandler implements ICommandHandler<AddNoteToBudgetCommand> {
  
  async execute(command: AddNoteToBudgetCommand): Promise<void> {
    try {
      this.validateCommand(command);
      
      const note = {
        id: this.generateNoteId(),
        budgetId: command.budgetId,
        content: command.noteContent,
        authorId: command.authorId,
        createdAt: command.createdAt || new Date(),
        updatedAt: new Date()
      };
      
      await this.saveNoteToDatabase(note);
      console.log(`Successfully added note to budget ${command.budgetId}`);
      
    } catch (error) {
      console.error('Failed to add note to budget:', error);
      throw error;
    }
  }
  
  private validateCommand(command: AddNoteToBudgetCommand): void {
    if (!command.budgetId || command.budgetId.trim() === '') {
      throw new Error('Budget ID is required');
    }
    
    if (!command.noteContent || command.noteContent.trim() === '') {
      throw new Error('Note content cannot be empty');
    }
    
    if (!command.authorId || command.authorId.trim() === '') {
      throw new Error('Author ID is required');
    }
    
    if (command.noteContent.length > 5000) {
      throw new Error('Note content exceeds maximum length');
    }
  }
  
  private generateNoteId(): string {
    return `note_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
  }
  
  private async saveNoteToDatabase(note: any): Promise<void> {
    console.log('Saving note:', note);
    return new Promise((resolve) => setTimeout(resolve, 100));
  }
}