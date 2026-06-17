import { ChangeDetectorRef, Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterModule],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {

  role: string = 'student';
  selectedRole: boolean = false;

  email: string = '';
  password: string = '';
  confirmPassword: string = '';

  fullname: string = '';
  user_id: string = '';
  course: string = '';
  faculty: string = '';
  phone: string = '';

  emailError: string = '';
  fullnameError: string = '';
  studentError: string = '';
  courseError: string = '';
  facultyError: string = '';
  phoneError: string = '';
  passwordError: string = '';
  confirmPasswordError: string = '';

  showPassword: boolean = false;
  showConfirmPassword: boolean = false;

  // Popup Message
  showMessage = false;
  message = '';
  isSuccess = false;

  constructor(
    private authService: AuthService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  selectRole(role: string) {
    this.role = role;
    this.selectedRole = true;
  }

  backRole() {
    this.selectedRole = false;
  }

  resetForm() {
    this.email = '';
    this.fullname = '';
    this.user_id = '';
    this.course = '';
    this.faculty = '';
    this.phone = '';
    this.password = '';
    this.confirmPassword = '';
  }

  register() {

    // RESET ERROR

    this.emailError = '';
    this.fullnameError = '';
    this.studentError = '';
    this.courseError = '';
    this.facultyError = '';
    this.phoneError = '';
    this.passwordError = '';
    this.confirmPasswordError = '';

    let isValid = true;

    // EMAIL

    if (!this.email) {

      this.emailError = 'Email không được để trống';
      isValid = false;

    } else {

      const emailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;

      if (!emailRegex.test(this.email)) {

        this.emailError ='Email phải có dạng abc@gmail.com';
        isValid = false;

      }
    }

    // FULLNAME

    if (!this.fullname) {

      this.fullnameError ='Họ tên không được để trống';
      isValid = false;

    }

    // USER ID

    if (!this.user_id) {

      this.studentError ='Mã người dùng không được để trống';
      isValid = false;

    }

    // STUDENT

    if (this.role === 'student') {

      const studentRegex = /^4651050\d{3}$/;

      if (this.user_id && !studentRegex.test(this.user_id)) {

        this.studentError ='Mã sinh viên phải có dạng 4651050xxx';
        isValid = false;

      }

      if (!this.course) {

        this.courseError = 'Khóa học không được để trống';
        isValid = false;

      }

      if (!this.faculty) {

        this.facultyError = 'Khoa không được để trống';
        isValid = false;

      }

      if (!this.phone) {

        this.phoneError = 'Số điện thoại không được để trống';
        isValid = false;

      }

    }

    // TEACHER

    if (this.role === 'teacher') {

      const teacherRegex = /^(TS|ThS)\d{3}$/;
      if (this.user_id && !teacherRegex.test(this.user_id)) {

        this.studentError ='Mã giảng viên phải có dạng TS001 hoặc ThS001';

        isValid = false;

      }

      if (!this.faculty) {

        this.facultyError ='Khoa không được để trống';

        isValid = false;

      }

      if (!this.phone) {

        this.phoneError = 'Số điện thoại không được để trống';

        isValid = false;

      }

    }

    // PASSWORD

    // if (!this.password) {

    //   this.passwordError = 'Mật khẩu không được để trống';
    //   isValid = false;

    // }
    if (!this.password) {

      this.passwordError =
        'Mật khẩu không được để trống';

      isValid = false;

    } else {

      const passwordRegex =
        /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&._-])[A-Za-z\d@$!%*#?&._-]{8,}$/;

      if (!passwordRegex.test(this.password)) {

        this.passwordError =
          'Mật khẩu tối thiểu 8 ký tự, gồm chữ cái, số và ký tự đặc biệt';

        isValid = false;

      }

    }

    // CONFIRM PASSWORD

    if (!this.confirmPassword) {

      this.confirmPasswordError = 'Vui lòng nhập lại mật khẩu';
      isValid = false;

    }

    // PASSWORD KHÔNG KHỚP

    if (this.password && this.confirmPassword &&
       this.password !== this.confirmPassword ) {
      this.confirmPasswordError = 'Mật khẩu không khớp';
      isValid = false;
    }

    if (!isValid) {
      return;
    }

    const data = {
      email: this.email,
      fullname: this.fullname,
      user_id: this.user_id,
      course: this.role === 'student' ? this.course : null,
      faculty: this.faculty,
      phone: this.phone,
      password: this.password,
      confirmPassword: this.confirmPassword,
      role: this.role
    };

    this.authService
      .register(data)
      .subscribe({

        next: (res: any) => {

          this.message = 'Đăng ký thành công';
          this.isSuccess = true;
          this.showMessage = true;
          this.cdr.detectChanges();

        },

        error: (err) => {

          this.message = err?.error?.message || 'Đăng ký thất bại';
          this.isSuccess = false;
          this.showMessage = true;
          this.cdr.detectChanges();
        }
      });

  }

  closeMessage() {

    this.showMessage = false;

  }

  confirmSuccess() {

    this.showMessage = false;
    this.router.navigate(['/']);

  }

}