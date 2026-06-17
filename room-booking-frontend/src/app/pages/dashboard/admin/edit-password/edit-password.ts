import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { UserService } from '../../../../services/user.service';


@Component({
  selector: 'app-edit-password',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './edit-password.html',
  styleUrl: './edit-password.css'
})
export class EditPasswordComponent implements OnInit {

  id!: number;
  password: string = '';

  constructor(
    private route: ActivatedRoute,
    private userService: UserService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // lấy id từ URL
    this.id = Number(this.route.snapshot.params['id']);
  }

  updatePassword() {
    if (!this.password) {
      alert("Vui lòng nhập mật khẩu");
      return;
    }

    this.userService.updatePassword(this.id, this.password)
      .subscribe({
        next: () => {
          alert("Cập nhật mật khẩu thành công");
          this.router.navigate(['/admin/user-management']);
        },
        error: (err) => {
          console.error(err);
          alert("Lỗi cập nhật mật khẩu");
        }
      });
  }
}