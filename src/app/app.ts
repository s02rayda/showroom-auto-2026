import { Component } from '@angular/core';
import { HeadBar } from './head-bar/head-bar';
import { SearchBar } from './search-bar/search-bar';
import { Auto } from './auto';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HeadBar, SearchBar, CommonModule],
   template: `
    <app-head-bar></app-head-bar>
    <div class="container">
      <app-search-bar [autos]="autoList" (selectAutoEvent)="updateAuto($event)"></app-search-bar>
      
      <div *ngIf="selectedAuto" class="details-container">
        <img [src]="selectedAuto.photo" alt="Photo de {{ selectedAuto.modele }}">
        <div class="details-info">
          <h2>{{ selectedAuto.marque }} {{ selectedAuto.modele }}</h2>
          <p><strong>Prix :</strong> {{ selectedAuto.prix }} DNT</p>
          <p><strong>Puissance :</strong> {{ selectedAuto.puissance }}</p>
          <p><strong>Unités disponibles :</strong> {{ selectedAuto.unitesDisponibles }}</p>
        </div>
      </div>
    </div>
  `,
  styleUrl: './app.css'
})
export class AppComponent {
  title = 'showroom-auto';
  autoList: Auto[] = [
    {
      marque: 'BMW',
      modele: 'X2',
      prix: 180000,
      puissance: '8 CV',
      photo: 'photos/x2.jpg', 
      unitesDisponibles: 5
    },
    {
      marque: 'BMW',
      modele: 'X3',
      prix: 220000,
      puissance: '9 CV',
      photo: 'photos/x3.jpg',
      unitesDisponibles: 3
    },
    {
      marque: 'Audi',
      modele: 'A3',
      prix: 163000,
      puissance: '6 CV',
      photo: 'photos/a3.png',
      unitesDisponibles: 11
    },
    {
      marque: 'Mercedes Benz',
      modele: 'GLA',
      prix: 203000,
      puissance: '8 CV',
      photo: 'photos/gla.png',
      unitesDisponibles: 4
    },
    {
      marque: 'Land Rover',
      modele: 'Range Rover Evoque',
      prix: 340000,
      puissance: '9 CV',
      photo: 'photos/evoque.png',
      unitesDisponibles: 4
    },
    {
      marque: 'Alfa Romeo',
      modele: 'Stelvio',
      prix: 268000,
      puissance: '18 CV',
      photo: 'photos/stelvio.png',
      unitesDisponibles: 11
    }
  ];
  selectedAuto: Auto | undefined;
  updateAuto(auto: Auto) {
    this.selectedAuto = auto;
  }
}