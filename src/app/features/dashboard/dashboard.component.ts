import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserProfileComponent } from '../user-profile/user-profile.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, UserProfileComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
})
export class DashboardComponent {
  user = { name: 'John Doe', role: 'Software Engineer' };

  updateWrongWay(): void {
    this.user.name = 'Jonathan Doe';
    console.log(
      'Step 1 [Dashboard] Object property mutated in place:',
      this.user,
    );
  }

  updateRightWay(): void {
    this.user = {
      ...this.user,
      name: 'Jonathan Doe',
    };
    console.log(
      'Step 1 [Dashboard] Created a new object reference in memory:',
      this.user,
    );
  }

  handleStatusUpdate(messageFromChild: string): void {
    console.log(
      '[Dashboard] Received event from child. Embedded message:',
      messageFromChild,
    );
    alert('Dashboard received event! Processing data: ' + messageFromChild);
  }
}
