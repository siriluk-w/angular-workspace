import { Injectable } from '@angular/core';
import { BehaviorSubject, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private defaultUser = { name: 'John Doe', role: 'Software Engineer' };
  private userSubject$ = new BehaviorSubject(this.defaultUser);
  private alertSubject$ = new Subject<string>();

  user$ = this.userSubject$.asObservable();
  alertNotification$ = this.alertSubject$.asObservable();

  updateUser(updatedUser: { name: string; role: string }): void {
    this.userSubject$.next(updatedUser);
    console.log('[Shared Service] Central User State updated:', updatedUser);
  }

  triggerAlert(message: string): void {
    this.alertSubject$.next(message);
    console.log('[Shared Service] Alert signal emitted:', message);
  }
}
