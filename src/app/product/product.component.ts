import { Component } from '@angular/core';


@Component({
  selector: 'app-product',
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.css']
})
export class ProductComponent {
  search:string=" Vitamin C "
  display=true
  products:prod[] = [{
  name:"Limcee",
  price:100,
  discount:50,
  instock:3,
  quantity:0
  },
  {
  name:"mayank",
  price:200,
  discount:50,
  instock:5,
  quantity:0
  },
  {
  name:"Limcee",
  price:100,
  discount:20,
  instock:2,
  quantity:0
  },
  {
  name:"Limcee",
  price:100,
  discount:20,
  instock:0,
  quantity:0
  },
  {
  name:"Limcee",
  price:150,
  discount:35,
  instock:0,
  quantity:0
  },
  {
  name:"Limcee",
  price:500,
  discount:10,
  instock:6,
  quantity:0
  }
  ]
  getFinalPrice(details:prod){
     return (details.price - ((details.discount * details.price)/100))
  }

  increment(details:prod){
    if(details.quantity < details.instock){
    details.quantity++
  }
}
  onclick(){
    this.display=false;
  }

  decrement(details:prod){
    if(details.quantity > 0){
    details.quantity--
  }
  }


}


interface prod{
  name:string,
  price:number,
  instock:number,
  quantity:number,
  discount:number
}