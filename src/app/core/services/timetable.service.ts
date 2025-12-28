import { Injectable, signal } from '@angular/core';
import { EventItemModel } from '../../models/event.model';

@Injectable({
  providedIn: 'root',
})
export class TimeTableService {
  private KEY = 'EVENT_TIMETABLE';

  getEvents(): EventItemModel[] {
    return JSON.parse(localStorage.getItem(this.KEY) || '[]');
  }

  saveEvents(events: EventItemModel[]) {
    localStorage.setItem(this.KEY, JSON.stringify(events));
  }

}
