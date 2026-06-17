import { Routes } from '@angular/router';

import { Login } from './pages/login/login';
import { Register } from './pages/register/register';

import { Student } from './pages/dashboard/student/student';
import { Teacher } from './pages/dashboard/teacher/teacher';
import { Admin } from './pages/dashboard/admin/admin';
// <!-- admin
import { RoomManagement } from './pages/dashboard/admin/room-management/room-management';
//QL_Tài khoản
import { UserManagement } from './pages/dashboard/admin/user-management/user-management';
import { BookingManagement } from './pages/dashboard/admin/booking-management/booking-management';
import { History } from './pages/dashboard/admin/history/history';
import { Reports } from './pages/dashboard/admin/reports/reports';
import { EditPasswordComponent } from './pages/dashboard/admin/edit-password/edit-password';
//ql_Phòng
import { AddRoom } from './pages/dashboard/admin/add-room/add-room';
import { EditRoom } from './pages/dashboard/admin/edit-room/edit-room';
//--!>

// student and teacher
import { RoomList } from './pages/rooms/room-list/room-list';
import { BookRoom } from './pages/rooms/booking-room/booking-room';
import { BookingStatus } from './pages/rooms/booking-status/booking-status';
import { BookingHistory } from './pages/rooms/booking-history/booking-history';
import { UserProfile } from './pages/profile/user-profile/user-profile';
//teacher thêm
import { BookingHall } from './pages/rooms/booking-hall/booking-hall';

// trang liên hệ
import { Contact } from './pages/contact/contact';
export const routes: Routes = [
    
    {
        path:'',
        component:Login
    },

    {
        path:'register',
        component:Register
    },
    {
    path: 'contact',
    component: Contact
},
    // student
    {
        path:'student',
        component:Student
    },

    {
        path:'rooms',
        component:RoomList
    },

    {
        path:'booking',
        component:BookRoom
    },
    //mượn hội trường
        {
        path:'booking-hall',
        component: BookingHall
    },

    {
        path:'booking-status',
        component:BookingStatus
    },

    {
        path:'booking-history',
        component:BookingHistory
    },

    {
        path:'profile',
        component:UserProfile
    },
    // teacher
    {
        path:'teacher',
        component:Teacher
    },
    // admin
    {
        path:'admin',
        component:Admin
    },

    {
        path:'admin/room-management',
        component:RoomManagement
    },

    {
        path:'admin/user-management',
        component:UserManagement
    },

    {
        path:'admin/history',
        component:History
    },

    {
        path:'admin/reports',
        component:Reports
    },
    //QL_Tài khoản
    {
        path: 'admin/edit-password/:id',
        component: EditPasswordComponent
    },


    // QL_Phòng
    {
        path:'admin/add-room',
        component:AddRoom
    },

    {
        path:'admin/edit-room/:id',
        component:EditRoom
    },
    // quản lý mượn phòng
    {
        path:'admin/booking-management',
        component:BookingManagement
    },
    
];