import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { BookingService } from '../../../services/booking.service';

@Component({
  selector: 'app-booking-status',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './booking-status.html',
  styleUrl: './booking-status.css'
})
export class BookingStatus implements OnInit {

  bookings: any[] = [];
  notifications: any[] = [];
  loading: boolean = false;
  userId: number = 0;
  filterStatus: string = 'pending';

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
    this.loadData();
  }

  loadData() {
    this.loading = true;
    this.cdr.detectChanges();        // [THÊM MỚI]

    this.bookingService.getBookingsByUser(this.userId).subscribe({
      next: (data: any[]) => {
        this.bookings = data;
        this.loading = false;
        this.cdr.detectChanges();    // [THÊM MỚI]
      },
      error: () => {
        this.loading = false;
        this.cdr.detectChanges();    // [THÊM MỚI]
      }
    });

    this.bookingService.getNotifications(this.userId).subscribe({
      next: (data: any[]) => {
        this.notifications = data;
        this.cdr.detectChanges();    // [THÊM MỚI]
      }
    });
  }

  get filteredBookings(): any[] {
    if (this.filterStatus === 'all') return this.bookings;
    return this.bookings.filter(b => b.status === this.filterStatus);
  }

  get unreadCount(): number {
    return this.notifications.filter(n => !n.is_read).length;
  }

  setFilter(status: string) {
    this.filterStatus = status;
    this.cdr.detectChanges();        // [THÊM MỚI]
  }

  markRead(notif: any) {
    if (notif.is_read) return;
    this.bookingService.markNotificationRead(notif.id).subscribe({
      next: () => {
        notif.is_read = 1;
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

  goBack() { this.router.navigate(['/student']); }
  goHistory() { this.router.navigate(['/booking-history']); }
}
