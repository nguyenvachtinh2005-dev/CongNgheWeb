import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Location } from '@angular/common';
import { BookingService } from '../../../../services/booking.service';

@Component({
  selector: 'app-booking-management',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './booking-management.html',
  styleUrls: ['./booking-management.css']
})
export class BookingManagement implements OnInit {

  bookings: any[] = [];

  // message
  message: string = '';
  messageType: 'success' | 'error' | '' = '';

  // modal reject
  showRejectBox: boolean = false;
  rejectId: number | null = null;
  rejectReason: string = '';

  // modal approve
  showApproveBox: boolean = false;
  approveId: number | null = null;

  constructor(
    private bookingService: BookingService,
    private cdr: ChangeDetectorRef,
    private location: Location
  ) {}

  ngOnInit(): void {
    this.loadBookings();
  }

  loadBookings() {
    this.bookingService.getAll().subscribe((res: any[]) => {
      this.bookings = [...res];
      this.cdr.detectChanges();
    });
  }

  approve(id: number) {

  this.approveId = id;
  this.showApproveBox = true;

}
confirmApprove() {

  if (!this.approveId) return;

  this.bookingService
    .approve(this.approveId)
    .subscribe(() => {

      this.showApproveBox = false;

      this.showMessage(
        'Duyệt thành công!',
        'success'
      );

      this.loadBookings();

    });

}

  // mở popup reject
  openReject(id: number) {
    this.rejectId = id;
    this.rejectReason = '';
    this.showRejectBox = true;
  }

  // xác nhận reject
  confirmReject() {

  if (!this.rejectId) return;

  this.bookingService.reject(
    this.rejectId,
    this.rejectReason
  ).subscribe(() => {
    
    this.showMessage('Từ chối thành công!', 'error');

    this.showRejectBox = false;

    this.loadBookings();

  });
}

  showMessage(msg: string, type: 'success' | 'error') {

  this.message = msg;
  this.messageType = type;

  setTimeout(() => {
    this.message = '';
    this.messageType = '';
    this.cdr.detectChanges();
  }, 3000);

}
  // PHÂN TRANG
    currentPage: number = 1;
    itemsPerPage: number = 10;

    get paginatedBookings() {
      const start = (this.currentPage - 1) * this.itemsPerPage;

      return this.bookings.slice(start, start + this.itemsPerPage);
    }

    get totalPages() {
      return Math.ceil(this.bookings.length / this.itemsPerPage);
    }

    nextPage() {
      if (this.currentPage < this.totalPages) {
        this.currentPage++;
      }
    }

    prevPage() {
      if (this.currentPage > 1) {
        this.currentPage--;
      }
    }
    
  goBack() {
    this.location.back();
  }
}