import { CommonModule } from '@angular/common';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Result } from '@mothertongues/search';
import { BehaviorSubject } from 'rxjs';
import { DataService } from '../data.service';
import { SearchEntryListComponent } from './search-entry-list.component';

describe('SearchEntryListComponent', () => {
  it('pages through matches and resets for new results', () => {
    const entries: Result[] = Array.from({ length: 21 }, (_, i) => [
      0, String(i + 1), [], 1,
    ]);
    const hash = Object.fromEntries(
      entries.map(([, id]) => [id, { word: id, definition: id }])
    );
    TestBed.configureTestingModule({
      imports: [CommonModule],
      declarations: [SearchEntryListComponent],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
      providers: [
        { provide: DataService, useValue: { $entriesHash: new BehaviorSubject(hash) } },
      ],
    });
    const fixture = TestBed.createComponent(SearchEntryListComponent);
    const view: HTMLElement = fixture.nativeElement;
    fixture.componentRef.setInput('entries', entries);
    fixture.detectChanges();
    expect(view.querySelectorAll('ion-item')).toHaveLength(20);

    view.querySelector<HTMLElement>('ion-buttons[slot="end"] ion-button')?.click();
    fixture.detectChanges();
    expect(view.querySelectorAll('ion-item')).toHaveLength(1);
    expect(view.querySelector('.matchLeftDiv')?.textContent).toBe('21');

    fixture.componentRef.setInput('entries', entries.slice(0, 1));
    fixture.detectChanges();
    expect(view.querySelector('.matchLeftDiv')?.textContent).toBe('1');
    expect(view.querySelector('ion-toolbar')).toBeNull();
  });
});
