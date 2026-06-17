import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-student',
  standalone: true,
  imports: [],
  templateUrl: './student.html',
  styleUrl: './student.css'
})
export class Student {

  constructor(
    private router: Router
  ) {}

  goRooms() {
    this.router.navigate(['/rooms']);
  }

  goStatus() {
    this.router.navigate(['/booking-status']);
  }

  goHistory() {
    this.router.navigate(['/booking-history']);
  }

  goProfile() {
    this.router.navigate(['/profile']);
  }
 }