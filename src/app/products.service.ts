import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';




interface prod{
  name:string,
  price:number,
  instock:number,
  quantity:number,
  imageUrl:string,
  discount:number
}
@Injectable({
  providedIn: 'root'
})


export class ProductsService {

private apiUrl = './assets/products.json'; 
 constructor(private http: HttpClient) {}
 getproducts(): Observable<prod[]> {
   return this.http.get<prod[]>(this.apiUrl);
   
 }
}