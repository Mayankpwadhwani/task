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

  selectedbutton:string='all'
  onFilterChange(value:string){
    this.selectedbutton=value;
  }



}