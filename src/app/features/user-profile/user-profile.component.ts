import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { UserService } from '../../core/services/user.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-user-profile',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './user-profile.component.html',
  styleUrl: './user-profile.component.scss',
})
export class UserProfileComponent implements OnInit, OnDestroy {
  userId: string | null = null;

  // Stream data straight from service (No need for manual inputs anymore)
  user$ = this.userService.user$;

  private alertSubscription!: Subscription;

  constructor(
    private route: ActivatedRoute,
    private userService: UserService,
  ) {}

  ngOnInit(): void {
    // Fetch dynamic id from URL params
    this.userId = this.route.snapshot.paramMap.get('id');
    console.log(`User ID fetched from URL: ${this.userId}`);

    // Subscribe to the global broadcast channel
    this.alertSubscription = this.userService.alertNotification$.subscribe(
      (message) => {
        if (message) {
          alert(`[Profile Page Received Signal!] \n${message}`);
        }
      },
    );
  }

  ngOnDestroy(): void {
    if (this.alertSubscription) {
      this.alertSubscription.unsubscribe();
    }
  }

  // Broadcast function to trigger alert across components
  sendNotificationToParent(): void {
    this.userService.triggerAlert('Hello from the standalone Profile Page!');
  }
}
