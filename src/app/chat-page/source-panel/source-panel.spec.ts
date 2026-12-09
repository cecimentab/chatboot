import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SourcePanel } from './source-panel';

describe('SourcePanel', () => {
  let component: SourcePanel;
  let fixture: ComponentFixture<SourcePanel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SourcePanel]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SourcePanel);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
