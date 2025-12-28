import { CommonModule } from '@angular/common';
import { Component, ElementRef, OnInit, signal, ViewChild } from '@angular/core';
import { MatTabsModule } from '@angular/material/tabs';
import { TimeTableService } from '../../../core/services/timetable.service';
import { VenueModel } from '../../../models/venue.model';
import { EventItemModel } from '../../../models/event.model';

@Component({
  selector: 'app-timetable',
  standalone: true,
  imports: [CommonModule, MatTabsModule],
  templateUrl: './timetable.html',
  styleUrl: './timetable.css',
})
export class Timetable implements OnInit {
  @ViewChild('scrollContainer') scrollContainer!: ElementRef;

  dates: Date[] = [];
  selectedDate!: string;
  slotHeight = 60;

  venues: VenueModel[] = [
    { id: 'v1', name: 'Venue 1' },
    { id: 'v2', name: 'Venue 2' },
    { id: 'v3', name: 'Venue 3' },
    { id: 'v4', name: 'Venue 4' },
    { id: 'v5', name: 'Venue 5' },
    { id: 'v6', name: 'Venue 6' },
    { id: 'v7', name: 'Venue 7' },
    { id: 'v8', name: 'Venue 8' },
    { id: 'v9', name: 'Venue 9' },
  ];

  events: EventItemModel[] = [
    {
      id: '1',
      title: 'Event1',
      date: '2025-12-28',
      venueId: 'v1',
      startTime: '09:00',
      endTime: '09:30',
    },
    {
      id: '2',
      title: 'Event2',
      date: '2025-12-28',
      venueId: 'v2',
      startTime: '10:00',
      endTime: '10:30',
    },
    {
      id: '3',
      title: 'Event3',
      date: '2025-12-28',
      venueId: 'v3',
      startTime: '09:45',
      endTime: '11:00',
    },
  ];

  times: string[] = [];

  constructor(private service: TimeTableService) {}

  ngOnInit() {
    this.generateDates();
    this.generateTimes();
  }

  generateDates() {
    for (let i = 0; i < 7; i++) {
      const d = new Date();
      d.setDate(d.getDate() + i);
      this.dates.push(d);
    }
    this.selectedDate = this.formatDate(this.dates[0]);
  }

  generateTimes() {
    let h = 9,
      m = 0;
    while (h < 24) {
      this.times.push(`${this.pad(h)}:${this.pad(m)}`);
      m += 15;
      if (m === 60) {
        h++;
        m = 0;
      }
    }
  }

  formatDate(d: Date) {
    return d.toISOString().split('T')[0];
  }

  pad(n: number) {
    return n.toString().padStart(2, '0');
  }

  getEventsForCell(time: string, venueId: string) {
    return this.events.filter(
      (e) => e.date === this.selectedDate && e.venueId === venueId && e.startTime === time
    );
  }

  getEventHeight(event: EventItemModel) {
    const toMin = (t: string) => {
      const [h, m] = t.split(':').map(Number);
      return h * 60 + m;
    };

    const diff = toMin(event.endTime) - toMin(event.startTime);
    return (diff / 15 + 1) * this.slotHeight;
  }

  scrollGrid(direction: 'up' | 'down') {
    const container = this.scrollContainer.nativeElement;
    const scrollStep = 120;

    if (direction === 'up') {
      container.scrollBy({ top: -scrollStep, behavior: 'smooth' });
    } else {
      container.scrollBy({ top: scrollStep, behavior: 'smooth' });
    }
  }
}
