import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ProductService } from '../../service/product.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Iproduct } from '../../model/product';
import { SnackbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.scss']
})
export class ProductFormComponent implements OnInit {

  productForm !: FormGroup

  id !: string;
  product !: Iproduct
  isInEditMode: boolean = false
  iSProductCanReturn: boolean = false;

  ratingArr: Array<number> = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

  constructor(private _productService: ProductService,
    private _Router: Router,
    private _Routs: ActivatedRoute,
    private _snackBar: SnackbarService
  ) { }

  ngOnInit(): void {
    this.creatForm()
    this.patchValue()
  }

  creatForm() {
    this.productForm = new FormGroup({
      name: new FormControl(null, [Validators.required]),
      category: new FormControl(null, [Validators.required]),
      price: new FormControl(null, [Validators.required]),
      stock: new FormControl(true),
      canReturn: new FormControl('1'),
      rating: new FormControl(1),
      brand: new FormControl(null, [Validators.required]),
      image: new FormControl(null, [Validators.required]),
      isAvailable: new FormControl(true),
    })
  }

  OnAddProduct() {
    if (this.productForm.valid) {
      let obj: Iproduct = { ...this.productForm.value, id: Date.now().toString() }
      this._productService.AddNewProduct(obj).subscribe({
        next: data => {

          console.log(data);
          this._productService.setFirstSelectedProduct$.next(true)
          this._snackBar.snackBar(`The Product with id ${data.id} is Added successfully`)
          this._Router.navigate(['products'])

        },
        error: err => {
          console.log(err);

        }
      })

    }
  }

  patchValue() {
    this.id = this._Routs.snapshot.params['id'];
    if (this.id) {
      this._productService.fetchSingelProductById(this.id).subscribe({
        next: data => {
          console.log(data);
          this.isInEditMode = true;
          this.productForm.patchValue(data);

          let canreturn = this._Routs.snapshot.queryParams['cr']
          if (canreturn == 0) {
            this.productForm.disable()
            this.iSProductCanReturn = true
          }
        },
        error: err => {
          console.log(err);

        }
      })
    } else {
      this.isInEditMode = false
    }
  }

  onUpdate() {
    if (this.productForm.valid) {
      let UPDATE_OBJ: Iproduct = {
        ...this.productForm.value,
        id: this.id
      }
      this._productService.updateUser(UPDATE_OBJ).subscribe({
        next: data => {
          console.log(data);
          this.isInEditMode = false
          this.productForm.reset()
          this._snackBar.snackBar(`The Product with id ${data.id} is updated successfully`)
          this._Router.navigate(['products', this.id], {
            queryParams: {
              cr: UPDATE_OBJ.canReturn
            }
          })
        },
        error: err => {
          console.log(err);

        }
      })
    }
  }

}
