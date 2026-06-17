import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-teacher',
  standalone: true,
  imports: [],
  templateUrl: './teacher.html',
  styleUrl: './teacher.css'
})
export class Teacher {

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