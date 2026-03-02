import { Injectable } from '@angular/core';
import { Iproduct } from '../model/product';
import { Observable, of, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  constructor() { }

  PRODUCTS: Array<Iproduct> = [
    {
      id: "1",
      name: "iPhone 14",
      category: "Mobile",
      price: 79999,
      stock: 10,
      rating: 4.5,
      brand: "Apple",
      image: "https://cdn.dxomark.com/wp-content/uploads/medias/post-126771/Apple-iPhone-14-Pro_FINAL_featured-image-packshot-review-1.jpg",
      isAvailable: true,
      canReturn : 1

    },
    {
      id: "2",
      name: "Samsung Galaxy S23",
      category: "Mobile",
      price: 74999,
      stock: 15,
      rating: 4.4,
      brand: "Samsung",
      image: "https://example.com/s23.jpg",
      isAvailable: true,
       canReturn : 0
    },
    {
      id: "3",
      name: "Dell Inspiron 15",
      category: "Laptop",
      price: 55999,
      stock: 5,
      rating: 4.2,
      brand: "Dell",
      image: "https://example.com/dell.jpg",
      isAvailable: true,
       canReturn : 1

    },
    {
      id: "4",
      name: "Sony Headphones",
      category: "Accessories",
      price: 2999,
      stock: 0,
      rating: 4.1,
      brand: "Sony",
      image: "https://example.com/sony.jpg",
      isAvailable: false,
       canReturn : 1
    },
    {
      id: "5",
      name: "HP Pavilion",
      category: "Laptop",
      price: 62999,
      stock: 8,
      rating: 4.3,
      brand: "HP",
      image: "https://example.com/hp.jpg",
      isAvailable: true,
       canReturn : 1
    }
  ];

  setFirstSelectedProduct$ = new Subject<boolean>()

  fetchAllProduct(): Observable<Iproduct[]> {
    return of(this.PRODUCTS)
  }

  fetchSingelProductById(id: string): Observable<Iproduct> {
    let FindObj = this.PRODUCTS.find(p => p.id === id)!;
    return of(FindObj)
  }

  AddNewProduct(product : Iproduct): Observable<Iproduct>{
    this.PRODUCTS.unshift(product)
    return of (product)
  }

  removeProduct(id : string): Observable<Iproduct>{
    let getIndex = this.PRODUCTS.findIndex(p => p.id === id);
    let removeArr = this.PRODUCTS.splice(getIndex,1)
    return of (removeArr[0])
  }

  updateUser(product : Iproduct) : Observable<Iproduct>{
    let getIndex = this.PRODUCTS.findIndex(p =>p.id === product.id);
    this.PRODUCTS[getIndex] = product;
    return of (product)
  }
}
