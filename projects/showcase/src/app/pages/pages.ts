import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  BhBarChart,
  BhHbarChart,
  BhLineChart,
  BhPieChart,
  BhEmptyState,
  BhKpiCard,
  BhToastService,
} from '@bonsai-hub/design-system';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzCheckboxModule } from 'ng-zorro-antd/checkbox';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { NzSwitchModule } from 'ng-zorro-antd/switch';
import { NzTableModule } from 'ng-zorro-antd/table';
import { NzTagModule } from 'ng-zorro-antd/tag';

interface Activity {
  name: string;
  sport: string;
  duration: string;
  distance: string;
  status: string;
  color: string;
}

const ACTIVITIES: Activity[] = [
  {
    name: 'Sortie longue',
    sport: 'Course',
    duration: '1 h 42',
    distance: '18,4 km',
    status: 'Terminée',
    color: 'green',
  },
  {
    name: 'Fractionné 6×400',
    sport: 'Course',
    duration: '0 h 58',
    distance: '9,1 km',
    status: 'Terminée',
    color: 'green',
  },
  {
    name: 'Séance renforcement',
    sport: 'Musculation',
    duration: '0 h 45',
    distance: '—',
    status: 'Terminée',
    color: 'green',
  },
  {
    name: 'Vélo endurance',
    sport: 'Vélo',
    duration: '2 h 10',
    distance: '52,0 km',
    status: 'Planifiée',
    color: 'blue',
  },
  {
    name: 'Natation technique',
    sport: 'Natation',
    duration: '0 h 40',
    distance: '1,6 km',
    status: 'Annulée',
    color: 'red',
  },
];

const SPLIT: [string, number][] = [
  ['Course', 46],
  ['Vélo', 30],
  ['Musculation', 14],
  ['Natation', 10],
];

@Component({
  selector: 'bhs-accueil',
  imports: [BhBarChart, BhKpiCard, NzCardModule, NzTableModule, NzTagModule, NzButtonModule],
  template: `
    <header class="sh__header">
      <div>
        <h1 class="sh__title">Entraînement de la semaine</h1>
        <p class="sh__sub">Données fictives : cette page réunit plusieurs composants.</p>
      </div>
      <button nz-button nzType="primary">Enregistrer une séance</button>
    </header>
    <div class="sh__kpis">
      <bh-kpi-card label="Séances" value="12" hint="+3 vs semaine précédente" tone="success"
        ><span>↗</span></bh-kpi-card
      >
      <bh-kpi-card label="Durée totale" value="7 h 20" hint="objectif 9 h" tone="accent"
        ><span>⏱</span></bh-kpi-card
      >
      <bh-kpi-card label="Distance" value="81 km" hint="course et vélo" tone="accent"
        ><span>📍</span></bh-kpi-card
      >
      <bh-kpi-card label="Alertes" value="2" hint="capteur à vérifier" tone="warning"
        ><span>!</span></bh-kpi-card
      >
    </div>
    <div class="sh__row">
      <nz-card nzTitle="Minutes par jour">
        <bh-bar-chart
          [values]="[48, 62, 0, 75, 40, 110, 35]"
          [labels]="['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim']"
          ariaLabel="Minutes par jour"
        />
      </nz-card>
      <nz-card nzTitle="Répartition">
        <div class="sh__split">
          @for (row of split; track row[0]) {
            <div class="sh__split-row">
              <span>{{ row[0] }}</span>
              <div class="sh__bar"><div class="sh__bar-fill" [style.width.%]="row[1]"></div></div>
              <span class="sh__muted">{{ row[1] }} %</span>
            </div>
          }
        </div>
      </nz-card>
    </div>
    <nz-card nzTitle="Dernières activités">
      <nz-table #t [nzData]="activities" [nzShowPagination]="false" nzSize="middle">
        <thead>
          <tr>
            <th>Activité</th>
            <th>Sport</th>
            <th>Durée</th>
            <th>Distance</th>
            <th>Statut</th>
          </tr>
        </thead>
        <tbody>
          @for (a of t.data; track a.name) {
            <tr>
              <td>{{ a.name }}</td>
              <td>{{ a.sport }}</td>
              <td>{{ a.duration }}</td>
              <td>{{ a.distance }}</td>
              <td>
                <nz-tag [nzColor]="a.color">{{ a.status }}</nz-tag>
              </td>
            </tr>
          }
        </tbody>
      </nz-table>
    </nz-card>
  `,
})
export class AccueilPage {
  protected readonly activities = ACTIVITIES;
  protected readonly split = SPLIT;
}

@Component({
  selector: 'bhs-boutons',
  imports: [NzButtonModule, NzCardModule],
  template: `
    <header class="sh__header">
      <div>
        <h1 class="sh__title">Boutons</h1>
        <p class="sh__sub">Variantes, tailles et états.</p>
      </div>
    </header>
    <nz-card nzTitle="Variantes">
      <div class="sh__actions sh__start">
        <button nz-button nzType="primary">Principal</button>
        <button nz-button>Secondaire</button>
        <button nz-button nzType="dashed">Pointillé</button>
        <button nz-button nzType="text">Texte</button>
        <button nz-button nzDanger>Danger</button>
      </div>
    </nz-card>
    <nz-card nzTitle="Tailles">
      <div class="sh__actions sh__start">
        <button nz-button nzType="primary" nzSize="small">Petit</button>
        <button nz-button nzType="primary">Moyen</button>
        <button nz-button nzType="primary" nzSize="large">Grand</button>
      </div>
    </nz-card>
    <nz-card nzTitle="États">
      <div class="sh__actions sh__start">
        <button nz-button nzType="primary" [nzLoading]="true">Chargement</button>
        <button nz-button nzType="primary" disabled>Désactivé</button>
        <button nz-button nzType="primary" nzShape="circle" aria-label="Ajouter">+</button>
      </div>
    </nz-card>
  `,
})
export class BoutonsPage {}

@Component({
  selector: 'bhs-champs',
  imports: [
    FormsModule,
    NzInputModule,
    NzSelectModule,
    NzSwitchModule,
    NzCheckboxModule,
    NzCardModule,
  ],
  template: `
    <header class="sh__header">
      <div>
        <h1 class="sh__title">Champs</h1>
        <p class="sh__sub">Saisie, sélection, interrupteurs et choix.</p>
      </div>
    </header>
    <div class="sh__row">
      <nz-card nzTitle="Saisie">
        <div class="sh__form">
          <label class="sh__field"
            ><span>Nom</span><input nz-input placeholder="Sortie longue"
          /></label>
          <label class="sh__field"
            ><span>Notes</span><input nz-input placeholder="Facultatif" disabled
          /></label>
        </div>
      </nz-card>
      <nz-card nzTitle="Sélection">
        <div class="sh__form">
          <div class="sh__field">
            <span>Sport</span>
            <nz-select [ngModel]="'run'" class="sh__full">
              <nz-option nzValue="run" nzLabel="Course" />
              <nz-option nzValue="bike" nzLabel="Vélo" />
              <nz-option nzValue="swim" nzLabel="Natation" />
            </nz-select>
          </div>
        </div>
      </nz-card>
    </div>
    <nz-card nzTitle="Interrupteurs et choix">
      <div class="sh__actions sh__start">
        <nz-switch [ngModel]="true" />
        <nz-switch [ngModel]="false" />
        <label nz-checkbox [(ngModel)]="optionA">Option A</label>
        <label nz-checkbox [(ngModel)]="optionB">Option B</label>
      </div>
    </nz-card>
  `,
})
export class ChampsPage {
  protected optionA = true;
  protected optionB = false;
}

@Component({
  selector: 'bhs-cartes',
  imports: [NzCardModule, NzTagModule],
  template: `
    <header class="sh__header">
      <div>
        <h1 class="sh__title">Cartes</h1>
        <p class="sh__sub">Surfaces de contenu, avec ou sans titre.</p>
      </div>
    </header>
    <div class="sh__kpis">
      <nz-card nzTitle="Avec titre"
        ><p class="sh__sub">Contenu d'une carte sur la surface du thème.</p></nz-card
      >
      <nz-card><p class="sh__sub">Carte sans titre.</p></nz-card>
      <nz-card nzTitle="Avec étiquettes">
        <nz-tag nzColor="green">Succès</nz-tag> <nz-tag nzColor="orange">Attention</nz-tag>
        <nz-tag nzColor="red">Erreur</nz-tag> <nz-tag nzColor="blue">Info</nz-tag>
      </nz-card>
    </div>
  `,
})
export class CartesPage {}

@Component({
  selector: 'bhs-tableaux',
  imports: [NzTableModule, NzTagModule, NzCardModule],
  template: `
    <header class="sh__header">
      <div>
        <h1 class="sh__title">Tableaux</h1>
        <p class="sh__sub">Données tabulaires, en taille normale et compacte.</p>
      </div>
    </header>
    <nz-card nzTitle="Activités">
      <nz-table #t [nzData]="activities" [nzShowPagination]="false" nzSize="middle">
        <thead>
          <tr>
            <th>Activité</th>
            <th>Sport</th>
            <th>Durée</th>
            <th>Distance</th>
            <th>Statut</th>
          </tr>
        </thead>
        <tbody>
          @for (a of t.data; track a.name) {
            <tr>
              <td>{{ a.name }}</td>
              <td>{{ a.sport }}</td>
              <td>{{ a.duration }}</td>
              <td>{{ a.distance }}</td>
              <td>
                <nz-tag [nzColor]="a.color">{{ a.status }}</nz-tag>
              </td>
            </tr>
          }
        </tbody>
      </nz-table>
    </nz-card>
    <nz-card nzTitle="Version compacte">
      <nz-table [nzData]="activities" [nzShowPagination]="false" nzSize="small">
        <thead>
          <tr>
            <th>Activité</th>
            <th>Durée</th>
          </tr>
        </thead>
        <tbody>
          @for (a of activities; track a.name) {
            <tr>
              <td>{{ a.name }}</td>
              <td>{{ a.duration }}</td>
            </tr>
          }
        </tbody>
      </nz-table>
    </nz-card>
  `,
})
export class TableauxPage {
  protected readonly activities = ACTIVITIES;
}

@Component({
  selector: 'bhs-indicateurs',
  imports: [BhKpiCard],
  template: `
    <header class="sh__header">
      <div>
        <h1 class="sh__title">Indicateurs</h1>
        <p class="sh__sub">Une valeur clé, une variation, une icône.</p>
      </div>
    </header>
    <div class="sh__kpis">
      <bh-kpi-card label="Accent" value="1 240" hint="neutre" tone="accent"
        ><span>★</span></bh-kpi-card
      >
      <bh-kpi-card label="Succès" value="+18 %" hint="sur 30 jours" tone="success"
        ><span>↗</span></bh-kpi-card
      >
      <bh-kpi-card label="Attention" value="3" hint="à traiter" tone="warning"
        ><span>!</span></bh-kpi-card
      >
      <bh-kpi-card label="Erreur" value="0" hint="aucune erreur" tone="danger"
        ><span>✕</span></bh-kpi-card
      >
    </div>
  `,
})
export class IndicateursPage {}

@Component({
  selector: 'bhs-graphiques',
  imports: [BhBarChart, BhPieChart, BhLineChart, BhHbarChart, NzCardModule],
  template: `
    <header class="sh__header">
      <div>
        <h1 class="sh__title">Graphiques</h1>
        <p class="sh__sub">Barres, courbes, camemberts, anneaux : couleurs du thème.</p>
      </div>
    </header>
    <div class="sh__pair">
      <nz-card nzTitle="Barres · semaine">
        <bh-bar-chart
          [values]="[48, 62, 0, 75, 40, 110, 35]"
          [labels]="['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim']"
          ariaLabel="Semaine"
        />
      </nz-card>
      <nz-card nzTitle="Courbe · tendance sur 12 mois">
        <bh-line-chart
          [values]="[3, 5, 2, 6, 4, 7, 5, 8, 6, 4, 3, 7]"
          [labels]="['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D']"
          ariaLabel="Tendance sur 12 mois"
        />
      </nz-card>
      <nz-card nzTitle="Camembert · répartition par sport">
        <bh-pie-chart
          [values]="[46, 30, 14, 10]"
          [labels]="['Course', 'Vélo', 'Musculation', 'Natation']"
          ariaLabel="Répartition par sport"
        />
      </nz-card>
      <nz-card nzTitle="Anneau · statuts des séances">
        <bh-pie-chart
          [donut]="true"
          [values]="[12, 4, 1]"
          [labels]="['Terminées', 'Planifiées', 'Annulées']"
          ariaLabel="Statuts des séances"
        />
      </nz-card>
      <nz-card nzTitle="Barres horizontales · objectifs">
        <bh-hbar-chart
          [values]="[82, 64, 45, 18]"
          [labels]="['Course', 'Vélo', 'Natation', 'Yoga']"
          ariaLabel="Avancement des objectifs"
        />
      </nz-card>
      <nz-card nzTitle="Barres · mois">
        <bh-bar-chart
          [values]="[3, 5, 2, 6, 4, 7, 5, 8, 6, 4, 3, 7]"
          [labels]="['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D']"
          ariaLabel="Mois"
        />
      </nz-card>
    </div>
  `,
})
export class GraphiquesPage {}

@Component({
  selector: 'bhs-retours',
  imports: [NzButtonModule, NzCardModule, BhEmptyState],
  template: `
    <header class="sh__header">
      <div>
        <h1 class="sh__title">Notifications et états</h1>
        <p class="sh__sub">Toasts et état vide.</p>
      </div>
    </header>
    <nz-card nzTitle="Notifications">
      <div class="sh__actions sh__start">
        <button nz-button (click)="toast.info('Synchronisation lancée')">Information</button>
        <button nz-button nzType="primary" (click)="toast.success('Séance enregistrée')">
          Succès
        </button>
        <button nz-button (click)="toast.warning('Objectif presque atteint')">Attention</button>
        <button nz-button nzDanger (click)="toast.error('Connexion au capteur perdue')">
          Erreur
        </button>
      </div>
    </nz-card>
    <nz-card nzTitle="État vide">
      <bh-empty-state />
    </nz-card>
    <nz-card nzTitle="État vide personnalisé">
      <bh-empty-state
        title="Aucune séance cette semaine"
        description="Enregistrez une séance pour voir vos statistiques."
      />
    </nz-card>
  `,
})
export class RetoursPage {
  protected readonly toast = inject(BhToastService);
}
