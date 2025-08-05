import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css']
})
export class SignupComponent {
  
  constructor(private snack:MatSnackBar,private router:Router){

  }

  onSubmit(form: NgForm){
    this.snack.open("Successfully registered","close")
    this.router.navigate(["/login"])
  }
}
