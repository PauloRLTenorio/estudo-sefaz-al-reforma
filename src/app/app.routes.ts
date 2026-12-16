import { Routes } from '@angular/router';
import { InicioPage } from './pages/inicio';
import { AulaPage } from './pages/aula';

export const routes: Routes = [
  { path: '', component: InicioPage, title: 'EC 132/23 · SEFAZ AL' },
  { path: 'aula/:id', component: AulaPage, title: 'Bloco · EC 132/23 · SEFAZ AL' },
  { path: 'labs', loadComponent: () => import('./pages/labs').then((m) => m.LabsPage), title: 'Simulações · EC 132/23 · SEFAZ AL' },
  { path: 'labs/:id', loadComponent: () => import('./pages/labs').then((m) => m.LabsPage), title: 'Simulação · EC 132/23 · SEFAZ AL' },
  { path: 'questoes', loadComponent: () => import('./pages/questoes').then((m) => m.QuestoesPage), title: 'Questões · EC 132/23 · SEFAZ AL' },
  { path: 'simulado', loadComponent: () => import('./pages/simulado').then((m) => m.SimuladoPage), title: 'Simulado · EC 132/23 · SEFAZ AL' },
  { path: 'revisao', loadComponent: () => import('./pages/revisao').then((m) => m.RevisaoPage), title: 'Revisão · EC 132/23 · SEFAZ AL' },
  { path: '**', redirectTo: '' },
];
