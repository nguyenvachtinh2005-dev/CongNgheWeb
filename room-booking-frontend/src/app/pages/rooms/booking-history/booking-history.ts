import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { BookingService } from '../../../services/booking.service';

@Component({
  selector: 'app-booking-history',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './booking-history.html',
  styleUrl: './booking-history.css'
})
export class BookingHistory implements OnInit {

  allBookings: any[] = [];
  loading: boolean = false;
  userId: number = 0;

  constructor(
    private bookingService: BookingService,
    private router: Router,
    private cdr: ChangeDetectorRef   // [THÊM MỚI]
  ) {}

  ngOnInit() {
    // [THÊM MỚI] Wrap typeof window để tránh lỗi SSR
    if (typeof window !== 'undefined') {
      this.userId = parseInt(localStorage.getItem('id') || '0');
    }
    this.loadHistory();
  }

  loadHistory() {
    this.loading = true;
    this.cdr.detectChanges();        // [THÊM MỚI]

    this.bookingService.getBookingsByUser(this.userId).subscribe({
      next: (data: any[]) => {
        this.allBookings = data;
        this.loading = false;
        this.cdr.detectChanges();    // [THÊM MỚI]
      },
      error: () => {
        this.loading = false;
        this.cdr.detectChanges();    // [THÊM MỚI]
      }
    });
  }

  getStatusLabel(status: string): string {
    const map: any = {
      'pending': 'Chờ duyệt',
      'approved': 'Đã duyệt',
      'rejected': 'Bị từ chối',
      'cancelled': 'Đã hủy'
    };
    return map[status] || status;
  }

  getStatusClass(status: string): string {
    const map: any = {
      'pending': 'status-pending',
      'approved': 'status-approved',
      'rejected': 'status-rejected',
      'cancelled': 'status-cancelled'
    };
    return map[status] || '';
  }

  formatDate(dateStr: string): string {
    if (!dateStr) return '';
    return new Date(dateStr).toLocaleDateString('vi-VN');
  }

  formatDateTime(dateStr: string): string {
    if (!dateStr) return '';
    return new Date(dateStr).toLocaleString('vi-VN');
  }

  goBack() { this.router.navigate(['/student']); }
  goStatus() { this.router.navigate(['/booking-status']); }
}
