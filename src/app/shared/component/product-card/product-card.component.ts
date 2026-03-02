import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../service/product.service';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { Iproduct } from '../../model/product';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetconformComponent } from '../getconform/getconform.component';
import { filter, switchMap } from 'rxjs';
import { SnackbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.scss']
})
export class ProductCardComponent implements OnInit {
  id !: string;
  product !: Iproduct

  constructor(private _ProductService: ProductService,
    private _matDiloge: MatDialog,
    private _Routs: ActivatedRoute,
    private _Router: Router,
    private _snackBar : SnackbarService

  ) { }

  ngOnInit(): void {
    this.getSingelIdbyObj()
  }

  getSingelIdbyObj() {
    // this.id = this._Routs.snapshot.params['id']
    this._Routs.params.subscribe((params: Params) => {
      this.id = params['id']
      this._ProductService.fetchSingelProductById(this.id).subscribe({
        next: data => {
          console.log(data);
          this.product = data

        },
        error: err => {
          console.log(err);

        }

      })
    })

  }

  onRemove() {
    let config = new MatDialogConfig()
    config.data = `Are You Sure, you want to remove product with id ${this.id}`;
    config.disableClose = true

    this._matDiloge.open(GetconformComponent, config).afterClosed().pipe(
      filter(flag => flag === true),
      switchMap(() => {
        return this._ProductService.removeProduct(this.id)
      })
    ).subscribe({
      next: data => {
        console.log(data);
        this._ProductService.setFirstSelectedProduct$.next(true)
        this._snackBar.snackBar(`The Product with id ${this.id} is Remove Successfull`)
        this._Router.navigate(['products'])

      },
      error: err => {
        console.log(err);

      }
    })
  }

  onRedirectToEdit() {
    this._Router.navigate(['edit'], {
      relativeTo: this._Routs,
      queryParamsHandling: 'preserve'
    })
  }


}
