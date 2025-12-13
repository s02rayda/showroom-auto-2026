import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Auto } from '../auto'; 
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-search-bar',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './search-bar.html',
  styleUrl: './search-bar.css'
})
export class SearchBar {
  @Input() autos: Auto[] = [];
  @Output() selectAutoEvent = new EventEmitter<Auto>();
  brandToSearch: string = ''; 
  filteredAutos: Auto[] = [];
  searchAutoList() {
    if (!this.brandToSearch) {
      this.filteredAutos = [];
      return;
    }
    this.filteredAutos = this.autos.filter(
      auto => auto.marque.toLowerCase() === this.brandToSearch.toLowerCase()
    );
  }
  selectedAuto(auto: Auto) {
    this.selectAutoEvent.emit(auto);
  }
}
