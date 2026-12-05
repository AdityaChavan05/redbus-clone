import { Component, Input, Output, EventEmitter } from '@angular/core';

export interface BusFilterCriteria {
  primo: boolean;
  ac: boolean;
  sleeper: boolean;
  singleSeats: boolean;
  evening18to24: boolean;
  highRated: boolean;
  liveTracking: boolean;
  volvo: boolean;
  depBefore6AM: boolean;
  dep6AMto12PM: boolean;
  dep12PMto6PM: boolean;
  depAfter6PM: boolean;
}

export type BusFilterState = BusFilterCriteria;

@Component({
  selector: 'app-left',
  templateUrl: './left.component.html',
  styleUrls: ['./left.component.css']
})
export class LeftComponent {
  @Input() fromCity: string = 'Bengaluru';
  @Input() toCity: string = 'Chennai';
  @Input() distanceKm: number = 346;

  @Output() filtersChange = new EventEmitter<BusFilterCriteria>();

  filters: BusFilterCriteria = {
    primo: false,
    ac: false,
    sleeper: false,
    singleSeats: false,
    evening18to24: false,
    highRated: false,
    liveTracking: false,
    volvo: false,
    depBefore6AM: false,
    dep6AMto12PM: false,
    dep12PMto6PM: false,
    depAfter6PM: false
  };

  toggleFilter(key: keyof BusFilterCriteria): void {
    this.filters[key] = !this.filters[key];
    this.emitFilters();
  }

  onDepartureTimeChange(): void {
    this.emitFilters();
  }

  clearAllFilters(): void {
    this.filters = {
      primo: false,
      ac: false,
      sleeper: false,
      singleSeats: false,
      evening18to24: false,
      highRated: false,
      liveTracking: false,
      volvo: false,
      depBefore6AM: false,
      dep6AMto12PM: false,
      dep12PMto6PM: false,
      depAfter6PM: false
    };
    this.emitFilters();
  }

  emitFilters(): void {
    this.filtersChange.emit({ ...this.filters });
  }
}