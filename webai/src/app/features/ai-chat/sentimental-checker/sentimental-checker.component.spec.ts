import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SentimentalCheckerComponent } from './sentimental-checker.component';

describe('SentimentalCheckerComponent', () => {
  let component: SentimentalCheckerComponent;
  let fixture: ComponentFixture<SentimentalCheckerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SentimentalCheckerComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SentimentalCheckerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
