import { Routes } from '@angular/router';
import { AuthLayout } from './layout/auth-layout/auth-layout';
import { Login } from './Components/login/login';
import { Register } from './Components/register/register';
import { MainLayout } from './layout/main-layout/main-layout';
import { Navbar } from './Components/navbar/navbar';
import { Home } from './Components/home/home';
import { TicketLayout } from './layout/ticket-layout/ticket-layout';
import { Ticketbooking } from './Components/ticketbooking/ticketbooking';


export const routes: Routes = [

 {
    path:'',component:AuthLayout,
  children:[{path:'login',component:Login},
    {path:'register',component:Register}]
} ,
 
{
    path:'',component:MainLayout,
    children:[{path:'home',component:Home}]
} ,

{
    path:'',component:TicketLayout,
    children:[{path:'ticketbooking',component:Ticketbooking}]

}




];
