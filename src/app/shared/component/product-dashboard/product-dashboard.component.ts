import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../service/product.service';
import { Iproduct } from '../../model/product';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-product-dashboard',
  templateUrl: './product-dashboard.component.html',
  styleUrls: ['./product-dashboard.component.scss']
})
export class ProductDashboardComponent implements OnInit {

  constructor(private _productService: ProductService,
    private Router: Router,
    private Routs: ActivatedRoute
  ) { }

  productArr !: Iproduct[]
  selectedPrductId !: string

  ngOnInit(): void {
    this.fetchAllProduct()

    this._productService.setFirstSelectedProduct$.subscribe({
      next : flag =>{
     
        setTimeout(() =>{
           if(flag){
            this.selectedPrductId = this.productArr[0].id
            this.setFirstProductAsSelected()
           }
        },0)
      
      },
      error : err =>{
        console.log(err);
        
      }
    })
  }

  fetchAllProduct() {
    this._productService.fetchAllProduct().subscribe({
      next: data => {
        console.log(data);
        this.productArr = data
        this.selectedPrductId = data[0].id
        this.setFirstProductAsSelected()
        // this.Router.navigate(['products', data[0].id], {
        //   relativeTo: this.Routs,
        //   queryParams: {
        //     cr: data[0].canReturn
        //   }
        // })
      },
      error: err => {
        console.log(err);

      }
    })
  }

  setFirstProductAsSelected(){
    this.Router.navigate([this.productArr[0].id], {
      relativeTo : this.Routs,
      queryParams : {
        cr : this.productArr[0].canReturn
      }
    })
  }

  navigateProductTo(product: Iproduct) {
    this.Router.navigate(['/products', product.id], {
      relativeTo: this.Routs,
      queryParams: {
        cr: product.canReturn
      }
    })
    this.selectedPrductId = product.id
  }

}
