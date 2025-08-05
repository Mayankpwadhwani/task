import { Component } from '@angular/core';


interface prod{
  name:string;
  price:number;
  instock:number;
  discount:number;
}

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
allProducts:prod[]=[];


recivedProducts(data:prod[]){
  this.allProducts=data;
}
}
