import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TaskService, Task, CreateTaskPayload, UpdateTaskPayload } from '../../../core/services/task.service';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './task-form.component.html',
  styleUrls: ['./task-form.component.css'],
})
export class TaskFormComponent implements OnInit {
  @Input() task: Task | null = null;
  @Output() close = new EventEmitter<void>();
  @Output() saved = new EventEmitter<void>();

  title = '';
  description = '';
  status: 'todo' | 'in-progress' | 'done' = 'todo';
  priority: 'low' | 'medium' | 'high' = 'medium';
  dueDate = '';
  errorMessage = '';
  isLoading = false;

  get isEditing(): boolean {
    return this.task !== null;
  }

  constructor(private taskService: TaskService) {}

  ngOnInit(): void {
    if (this.task) {
      this.title = this.task.title;
      this.description = this.task.description;
      this.status = this.task.status;
      this.priority = this.task.priority;
      this.dueDate = this.task.dueDate
        ? new Date(this.task.dueDate).toISOString().split('T')[0]
        : '';
    }
  }

  onSubmit(): void {
    if (!this.title.trim()) {
      this.errorMessage = 'Title is required';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    if (this.isEditing && this.task) {
      const payload: UpdateTaskPayload = {
        title: this.title.trim(),
        description: this.description.trim(),
        status: this.status,
        priority: this.priority,
        dueDate: this.dueDate || null,
      };

      this.taskService.updateTask(this.task._id, payload).subscribe({
        next: () => {
          this.saved.emit();
        },
        error: (err) => {
          this.errorMessage = err.error?.message || 'Failed to update task';
          this.isLoading = false;
        },
      });
    } else {
      const payload: CreateTaskPayload = {
        title: this.title.trim(),
        description: this.description.trim(),
        status: this.status,
        priority: this.priority,
        dueDate: this.dueDate || undefined,
      };

      this.taskService.createTask(payload).subscribe({
        next: () => {
          this.saved.emit();
        },
        error: (err) => {
          this.errorMessage = err.error?.message || 'Failed to create task';
          this.isLoading = false;
        },
      });
    }
  }

  onOverlayClick(event: MouseEvent): void {
    if ((event.target as HTMLElement).classList.contains('modal-overlay')) {
      this.close.emit();
    }
  }
}
