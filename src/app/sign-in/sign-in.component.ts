import { Component, OnInit } from '@angular/core';
import { AuthService } from '../auth.service';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router'; // Import Router

@Component({
  selector: 'sign-in',
  standalone: true,
  templateUrl: './sign-in.component.html',
  styleUrls: ['./sign-in.component.css'],
  imports: [CommonModule]
})
export class SignInComponent implements OnInit {
  message: string = '';
logicStatus:any=true;
  constructor(public authService: AuthService, private router: Router) {} // Inject Router

  ngOnInit() {
    console.log(this.logicStatus)
 this.logicStatus=this.authService.isLoggedIn();
      console.log(this.logicStatus)

      if(this.authService.isLoggedIn() == true){
this.logout()
      }
        //  localStorage.setItem("loggedInStatus", "false");
  }

  login(username: string, password: string): boolean {
        this.logicStatus=this.authService.isLoggedIn();
    this.message = '';
    if (!this.authService.login(username, password)) {
      localStorage.setItem("loggedInStatus", "false");
      this.message = 'Incorrect credentials.';
      setTimeout(() => {
        this.message = '';
      }, 2500);
    } else {
      console.log('Login successful');
      localStorage.setItem("loggedInStatus","true");
      // Navigate to the list component upon successful login
      this.router.navigate(['/lists']);
    }
    return false;
  }

  logout(): boolean {
    this.authService.logout();
      this.router.navigate(['/home']);
    return false;
  }
}


