import { Component, OnInit } from '@angular/core';
import { ProductsService } from '../products.service';
import { HttpClient } from '@angular/common/http';



interface prod{
  name:string,
  price:number,
  instock:number,
  quantity:number,
  imageUrl:string,
  discount:number
}
@Component({
  selector: 'app-product',
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.css']
})
export class ProductComponent implements OnInit{
  products:prod[]=[];
  filteredproducts:prod[]=[]
  totalProductCount:number=0;
  totalProductsinstock:number=0;
  totalproductsoutofstock:number=0;
  
  constructor(
    private productsService:ProductsService,private http:HttpClient
  ){

  }
  ngOnInit(): void {
    this.productsService.getproducts().subscribe((data)=>{
      this.products=data;
      this.filteredproducts=this.products
      console.log(this.products)
      this.totalProductCount=this.products.length;
     this.totalProductsinstock=this.products.filter(p=>p.instock).length;
     this.totalproductsoutofstock=this.products.filter(p=>p.instock==0).length;
    });
  }
 
  search:string="  "
  display=true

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
    console.log(this.search);
    this.filteredproducts=this.products.filter(item=>
      item.name.toLowerCase().includes(this.search.toLowerCase())
    );
    console.log(this.filteredproducts)
  }

  decrement(details:prod){
    if(details.quantity > 0){
    details.quantity--
  }
  }





}
  // products:prod[] = [{
  // name:"Limcee",
  // price:100,
  // discount:50,
  // img:'assets/lim.jpg',
  // instock:3,
  // quantity:0
  // },
  // {
  // name:"mayank",
  // price:200,
  // discount:50,
  // img:'assets/lim.jpg',
  // instock:5,
  // quantity:0
  // },
  // {
  // name:"Limcee",
  // price:100,
  // discount:20,
  // img:'assets/lim.jpg',
  // instock:2,
  // quantity:0
  // },
  // {
  // name:"Limcee",
  // price:100,
  // discount:20,
  // img:'assets/lim.jpg',
  // instock:0,
  // quantity:0
  // },
  // {
  // name:"Limcee",
  // price:150,
  // discount:35,
  // img:'assets/lim.jpg',
  // instock:0,
  // quantity:0
  // },
  // {
  // name:"Limcee",
  // price:500,
  // discount:10,
  // img:'assets/lim.jpg',
  // instock:6,
  // quantity:0
  // }
  // ]
  

//   increment(details:prod){
//     if(details.quantity < details.instock){
//     details.quantity++
//   }
// }
//   onclick(){
//     this.display=false;
//     console.log(this.search);
//     this.filteredproducts=this.products.filter((item)=>{
//       item.name.toLowerCase().includes(this.search.toLowerCase())
//     });
//   }

//   decrement(details:prod){
//     if(details.quantity > 0){
//     details.quantity--
//   }
//   }

  
// }


// interface prod{
//   name:string,
//   price:number,
//   instock:number,
//   img:string
//   quantity:number,
//   discount:number
// }