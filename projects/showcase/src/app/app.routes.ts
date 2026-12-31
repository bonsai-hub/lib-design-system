import { Routes } from '@angular/router';
import { CalendrierPage } from './pages/calendrier.page';
import {
  AccueilPage,
  BoutonsPage,
  CartesPage,
  ChampsPage,
  GraphiquesPage,
  IndicateursPage,
  RetoursPage,
  TableauxPage,
} from './pages/pages';

export const routes: Routes = [
  { path: '', component: AccueilPage, pathMatch: 'full' },
  { path: 'boutons', component: BoutonsPage },
  { path: 'champs', component: ChampsPage },
  { path: 'cartes', component: CartesPage },
  { path: 'tableaux', component: TableauxPage },
  { path: 'indicateurs', component: IndicateursPage },
  { path: 'graphiques', component: GraphiquesPage },
  { path: 'retours', component: RetoursPage },
  { path: 'calendrier', component: CalendrierPage },
  { path: '**', redirectTo: '' },
];
