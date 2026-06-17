import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { BookingService } from '../../../services/booking.service';

@Component({
  selector: 'app-booking-room',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './booking-room.html',
  styleUrl: './booking-room.css'
})
export class BookRoom implements OnInit {

  room: any = null;
  userId: number = 0;

  form = {
    booking_date: '',
    start_time: '',
    end_time: '',
    purpose: ''
  };

  submitting: boolean = false;
  message: string = '';
  messageType: 'success' | 'error' | '' = '';

  constructor(
    private bookingService: BookingService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {

    const nav = this.router.getCurrentNavigation();

    if (nav?.extras?.state) {
      this.room = nav.extras.state['room'];
    }
  }

  ngOnInit() {

    // SSR SAFE
    if (typeof window === 'undefined') {
      return;
    }

    console.log(
      'id localStorage = ',
      window.localStorage.getItem('id')
    );

    console.log(
      'user_id localStorage = ',
      window.localStorage.getItem('user_id')
    );

    // DÙNG users.id
    this.userId = Number(
      window.localStorage.getItem('id')
    );

    console.log(
      'USER ID = ',
      this.userId
    );

    const room =
      window.localStorage.getItem('selectedRoom');

    this.room = room
      ? JSON.parse(room)
      : null;

    console.log(
      'ROOM = ',
      this.room
    );

    if (!this.userId) {

      alert('Chưa đăng nhập');

      this.router.navigate(['/']);

      return;
    }

    if (!this.room) {

      this.router.navigate(['/rooms']);

      return;
    }
  }

  get minDate(): string {
    return new Date().toISOString().split('T')[0];
  }

  submit() {

    if (
      !this.form.booking_date ||
      !this.form.start_time ||
      !this.form.end_time ||
      !this.form.purpose
    ) {
      this.showMessage(
        'Vui lòng điền đầy đủ thông tin!',
        'error'
      );
      return;
    }

    if (
      this.form.start_time >=
      this.form.end_time
    ) {
      this.showMessage(
        'Giờ kết thúc phải sau giờ bắt đầu!',
        'error'
      );
      return;
    }

    this.submitting = true;

    const data = {
      user_id: this.userId,
      room_id: this.room.id,
      ...this.form
    };

    console.log(
      'DATA SEND = ',
      data
    );

    this.bookingService.createBooking(data)
      .subscribe({

        next: (res: any) => {

          this.submitting = false;

          this.showMessage(
            'Đăng ký thành công! Yêu cầu đang chờ admin duyệt.',
            'success'
          );

          setTimeout(() => {

            this.router.navigate([
              '/booking-status'
            ]);

          }, 2000);

          this.cdr.detectChanges();
        },

        error: (err: any) => {

          console.log(
            'BOOKING ERROR = ',
            err
          );

          this.submitting = false;

          this.showMessage(
            err.error?.message ||
            'Đăng ký thất bại, vui lòng thử lại.',
            'error'
          );

          this.cdr.detectChanges();
        }

      });
  }

  showMessage(
    msg: string,
    type: 'success' | 'error'
  ) {

    this.message = msg;
    this.messageType = type;

    this.cdr.detectChanges();

    setTimeout(() => {
      this.message = '';
      this.messageType = '';
      this.cdr.detectChanges();

    }, 5000);
  }
  goBack() {
    this.router.navigate(['/rooms']);
  }
}