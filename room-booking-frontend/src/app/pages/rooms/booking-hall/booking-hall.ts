import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-booking-hall',
  standalone: true,
  templateUrl: './booking-hall.html',
  styleUrl: './booking-hall.css'
})
export class BookingHall {

  constructor(
    private router: Router
  ) {}

  goHallList() {
    this.router.navigate(['/hall-list']);
  }

  goBack() {
    this.router.navigate(['/teacher']);
  }

}