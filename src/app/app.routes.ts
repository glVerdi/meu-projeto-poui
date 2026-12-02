import { Routes } from '@angular/router';
import {Home} from './home/home';
import { Produtos } from './produtos/produtos';
import { Vendas } from './vendas/vendas';
import { Financeiro } from './financeiro/financeiro';

export const routes: Routes = [
    {
        path: 'home',
        component: Home
    },
    {
        path: 'produtos',
        component: Produtos
    },
    {
        path: 'vendas',
        component: Vendas
    },
    {
        path: 'financeiro',
        component: Financeiro
    }
];
