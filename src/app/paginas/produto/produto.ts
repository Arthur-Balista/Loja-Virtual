import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';

import { ProdutoService } from '../../services/produto';

@Component({
  selector: 'app-produto',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './produto.html',
  styleUrl: './produto.css'
})
export class ProdutoComponent implements OnInit {

  produto: any;

  constructor(
    private route: ActivatedRoute,
    private produtoService: ProdutoService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {

    const id = Number(
      this.route.snapshot.paramMap.get('id')
    );


    this.produtoService
      .buscarProduto(id)
      .subscribe((res) => {


        this.produto = res;

        this.cdr.detectChanges();
      });
  }
}