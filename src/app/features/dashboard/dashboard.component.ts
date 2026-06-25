import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subject, of } from 'rxjs';
import { switchMap, mergeMap, delay } from 'rxjs/operators';
import { RouterLink } from '@angular/router';
import { UserService } from '../../core/services/user.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
})
export class DashboardComponent implements OnInit {
  private searchSubject = new Subject<string>();
  searchResult: string = 'No search results yet.';

  private bookingSubject = new Subject<number>();
  bookingLogs: string[] = [];
  bookingCount = 0;

  user$ = this.userService.user$;

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    // 1. switchMap logic for search
    this.searchSubject
      .pipe(
        switchMap((keyword) => {
          console.log(
            `[switchMap] Cancels old search. Fetching for: ${keyword}`,
          );
          return of(`Flight results for [${keyword}] updated!`).pipe(
            delay(2000),
          );
        }),
      )
      .subscribe((result) => {
        this.searchResult = result;
      });

    // 2. mergeMap logic for concurrent booking
    this.bookingSubject
      .pipe(
        mergeMap((id) => {
          console.log(
            `📡 [mergeMap] Processing booking simultaneously for ID: ${id}`,
          );
          return of(`Ticket ID #${id} is successfully registered.`).pipe(
            delay(2000),
          );
        }),
      )
      .subscribe((logMessage) => {
        this.bookingLogs.push(logMessage);
      });
  }

  onSearchInput(keyword: string): void {
    this.searchSubject.next(keyword);
  }

  onBookFlight(): void {
    this.bookingCount++;
    this.bookingSubject.next(this.bookingCount);
  }

  updateWrongWay(): void {
    const currentUser = (this.userService as any).userSubject$.value;
    currentUser.name = 'Jonathan Doe (Mutated)';

    this.userService.updateUser(currentUser);
  }

  updateRightWay(): void {
    const currentUser = (this.userService as any).userSubject$.value;

    this.userService.updateUser({
      ...currentUser,
      name: 'Jonathan Doe (New Ref)',
    });
  }

  handleStatusUpdate(messageFromChild: string): void {
    console.log(
      '[Dashboard] Received event from child. Embedded message:',
      messageFromChild,
    );
    alert('Dashboard received event! Processing data: ' + messageFromChild);
  }
}
