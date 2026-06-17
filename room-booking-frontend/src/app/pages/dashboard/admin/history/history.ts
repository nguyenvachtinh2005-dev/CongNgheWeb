import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HistoryService } from '../../../../services/history.service';
import { Location } from '@angular/common';


@Component({
  selector: 'app-history',
  standalone: true,
  imports: [CommonModule, FormsModule], // FIX *ngIf + *ngFor + date pipe
  templateUrl: './history.html',
  styleUrls: ['./history.css']
})
export class History implements OnInit {

  histories: any[] = [];
  loading: boolean = false;
  error: string = '';

  constructor(
    private historyService: HistoryService,
    private cdr: ChangeDetectorRef, 
    private location: Location
  ) {}

  ngOnInit(): void {
    this.loadHistory();
  }

  loadHistory(): void {
    this.loading = true;
    this.error = '';

    this.historyService.getHistory().subscribe({
      next: (res: any) => {
        this.histories = res?.data || res || [];
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (err: any) => {
        console.error(err);
        this.error = 'Không thể tải lịch sử';
        this.loading = false;
      }
    });
  }
  // PAGINATION
currentPage: number = 1;
itemsPerPage: number = 10;

get paginatedHistories() {

  const start =
    (this.currentPage - 1) *
    this.itemsPerPage;

  return this.histories.slice(
    start,
    start + this.itemsPerPage
  );

}

get totalPages() {

  return Math.ceil(
    this.histories.length /
    this.itemsPerPage
  );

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