import { Component } from '@angular/core';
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

  // onsubmit(){
  //   this.snack.open("Success","close")
  // }
  
  onSubmit(form: NgForm){
  
    this.snack.open("Success","close")
    this.router.navigate(["/product"])

  }
  
}
