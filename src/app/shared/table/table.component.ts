import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ProductsService } from 'src/app/products.service';
import { Output,EventEmitter } from '@angular/core';

interface prod{
  name:string,
  price:number,
  instock:number,
  quantity:number,
  imageUrl:string,
  discount:number
}
@Component({
  selector: 'app-table',
  templateUrl: './table.component.html',
  styleUrls: ['./table.component.css']
})
export class TableComponent implements OnInit {
products:prod[]=[];
displayedColumns: string[] = ['name', 'price', 'instock','discount'];
constructor(
    private productsService:ProductsService,private http:HttpClient
  ){}
  getFinalPrice(products:prod){
     return (products.price - ((products.discount * products.price)/100))
  }
ngOnInit(): void {
    this.productsService.getproducts().subscribe((data)=>{
    this.products=data;
    this.table.emit(this.products);
    
});

}
 @Output() 
 table = new EventEmitter<prod[]>();
 
 
}