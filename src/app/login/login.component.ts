import { Component, ElementRef, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';


@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  constructor(private snack: MatSnackBar,private router:Router){}


  onSubmit(form: NgForm){
   const {username,password}=form.value;

   if (username && password){
    localStorage.setItem('token','dummy_token');
    this.snack.open("Success","close")
    this.router.navigate(['/product']);
   }else {
    this.snack.open("Enter valid credentials","close")
   }
    
    // this.snack.open("Success","close")
    // this.router.navigate(["/product"])

  }
  
  
}
