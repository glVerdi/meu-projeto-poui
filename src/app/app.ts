// Lógica da aplicação
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';

import { PoMenuItem, PoMenuModule, PoPageModule, PoToolbarModule, PoButtonModule, PoModule, PoChartSerie,  } from '@po-ui/ng-components';
@Component({
  selector: 'app-root',
  imports: [CommonModule, PoToolbarModule, PoMenuModule, PoPageModule, PoButtonModule, PoModule, RouterOutlet],
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
})
export class App {
  readonly menus: Array<PoMenuItem> = [
    {label: 'Home', 
      shortLabel: 'Home',
      icon: 'an an-house',
      link: '/home',
      action: this.Navigate.bind(this)
    }, 
    {label: 'Produtos',
      shortLabel: 'Produtos',
      icon: 'an an-shopping-cart',
      link: '/produtos',
      action: this.Navigate.bind(this),
      subItems: [
        {
          label: 'Vendidios',
          link: 'produtos/vendidos',
          action: this.Navigate.bind(this)
        },
        {
          label: 'Estoque',
          link: 'produtos/estoque',
          action: this.Navigate.bind(this)
        }
      ]
    }, 
    {label: 'Vendas',
      shortLabel: 'Vendas',
      icon: 'an an-shopping-bag',
      link: '/vendas',
      action: this.Navigate.bind(this)
    },
    {label: 'Financeiro',
      shortLabel: 'Financeiro',
      icon: 'an an-money',
      link: '/financeiro',
      action: this.Navigate.bind(this),
      subItems: [
        {
          label: 'Notas',
          link: '/financeiro/notas',
          action: this.Navigate.bind(this)
        },
        {
          label: 'Títulos',
          link: '/financeiro/titulos',
          action: this.Navigate.bind(this)
        }
      ]
    },
  ];

  constructor(
    private router: Router
  ){}

  Navigate(route: any){
    console.log(route.limk);
    this.router.navigate([{route}])
  }

   series: Array<PoChartSerie> = [
    {
      label: 'clientes pagos',
      data: 100
    },
    {
      label: 'clientes não pagos',
      data: 300
    },
    {
      label: 'clientes',
      data: 400
    }
  ];

  clicouEmUmaSerie(event: any){
    console.log(event);
  }

  escorregouEmUmaSerie(event: any){
    console.log(event);
  }
  
}
