import {
  Component,
  Input,
  Output,
  EventEmitter,
  ChangeDetectionStrategy,
  OnChanges,
  SimpleChange,
  SimpleChanges,
} from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-user-profile',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './user-profile.component.html',
  styleUrl: './user-profile.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UserProfileComponent implements OnChanges {
  @Input() user!: { name: string; role: string };
  @Output() statusUpdated = new EventEmitter<string>();

  ngOnChanges(changes: SimpleChanges): void {
    console.log(
      '[Child] ngOnchanges triggered! New reference received',
      changes,
    );
  }

  sendNotificationToParent(): void {
    this.statusUpdated.emit('Form submission confirmed by the user.');
  }
}
