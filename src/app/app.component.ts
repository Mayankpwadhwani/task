import { Component } from '@angular/core';
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {

  details = {
  name:"Limcee",
  price:100,
  discount:20,
  instock:0
  }

  getFinalPrice(){
   return (this.details.price - (this.details.discount*100/this.details.price))
  }

  increment(){
    if(this.details.instock <=9){
    this.details.instock++
  }
}
  

  decrement(){
    if(this.details.instock > 0){
    this.details.instock--
  }
  }
}
