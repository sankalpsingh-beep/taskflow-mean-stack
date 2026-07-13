import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TaskService, Task } from '../../../core/services/task.service';
import { NavbarComponent } from '../../../shared/components/navbar/navbar.component';
import { TaskFormComponent } from '../task-form/task-form.component';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, FormsModule, NavbarComponent, TaskFormComponent],
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.css'],
})
export class TaskListComponent implements OnInit {
  tasks = signal<Task[]>([]);
  filteredTasks = signal<Task[]>([]);
  isLoading = signal(true);
  errorMessage = signal('');
  searchQuery = '';
  statusFilter = 'all';
  priorityFilter = 'all';

  // Modal state
  showForm = signal(false);
  editingTask = signal<Task | null>(null);

  constructor(private taskService: TaskService) {}

  ngOnInit(): void {
    this.loadTasks();
  }

  loadTasks(): void {
    this.isLoading.set(true);
    this.errorMessage.set('');

    this.taskService.getTasks().subscribe({
      next: (tasks) => {
        this.tasks.set(tasks);
        this.applyFilters();
        this.isLoading.set(false);
      },
      error: (err) => {
        this.errorMessage.set(err.error?.message || 'Failed to load tasks');
        this.isLoading.set(false);
      },
    });
  }

  applyFilters(): void {
    let result = [...this.tasks()];

    // Search filter
    if (this.searchQuery.trim()) {
      const query = this.searchQuery.toLowerCase();
      result = result.filter(
        (task) =>
          task.title.toLowerCase().includes(query) ||
          task.description.toLowerCase().includes(query)
      );
    }

    // Status filter
    if (this.statusFilter !== 'all') {
      result = result.filter((task) => task.status === this.statusFilter);
    }

    // Priority filter
    if (this.priorityFilter !== 'all') {
      result = result.filter((task) => task.priority === this.priorityFilter);
    }

    this.filteredTasks.set(result);
  }

  openCreateForm(): void {
    this.editingTask.set(null);
    this.showForm.set(true);
  }

  openEditForm(task: Task): void {
    this.editingTask.set(task);
    this.showForm.set(true);
  }

  closeForm(): void {
    this.showForm.set(false);
    this.editingTask.set(null);
  }

  onTaskSaved(): void {
    this.closeForm();
    this.loadTasks();
  }

  deleteTask(task: Task): void {
    if (!confirm(`Are you sure you want to delete "${task.title}"?`)) {
      return;
    }

    this.taskService.deleteTask(task._id).subscribe({
      next: () => {
        this.loadTasks();
      },
      error: (err) => {
        this.errorMessage.set(err.error?.message || 'Failed to delete task');
      },
    });
  }

  toggleStatus(task: Task): void {
    const statusOrder: Array<'todo' | 'in-progress' | 'done'> = ['todo', 'in-progress', 'done'];
    const currentIndex = statusOrder.indexOf(task.status);
    const nextStatus = statusOrder[(currentIndex + 1) % statusOrder.length];

    this.taskService.updateTask(task._id, { status: nextStatus }).subscribe({
      next: () => {
        this.loadTasks();
      },
      error: (err) => {
        this.errorMessage.set(err.error?.message || 'Failed to update task');
      },
    });
  }

  getStatusLabel(status: string): string {
    const labels: Record<string, string> = {
      'todo': 'To Do',
      'in-progress': 'In Progress',
      'done': 'Done',
    };
    return labels[status] || status;
  }

  getPriorityLabel(priority: string): string {
    const labels: Record<string, string> = {
      'low': 'Low',
      'medium': 'Medium',
      'high': 'High',
    };
    return labels[priority] || priority;
  }

  getTaskStats(): { total: number; todo: number; inProgress: number; done: number } {
    const all = this.tasks();
    return {
      total: all.length,
      todo: all.filter((t) => t.status === 'todo').length,
      inProgress: all.filter((t) => t.status === 'in-progress').length,
      done: all.filter((t) => t.status === 'done').length,
    };
  }

  formatDate(dateStr: string | null): string {
    if (!dateStr) return 'No due date';
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  }

  isOverdue(dateStr: string | null, status: string): boolean {
    if (!dateStr || status === 'done') return false;
    return new Date(dateStr) < new Date();
  }
}
