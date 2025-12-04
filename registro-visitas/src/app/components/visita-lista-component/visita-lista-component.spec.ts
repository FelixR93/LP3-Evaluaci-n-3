import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VisitaListaComponent } from './visita-lista-component';

describe('VisitaListaComponent', () => {
  let component: VisitaListaComponent;
  let fixture: ComponentFixture<VisitaListaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VisitaListaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VisitaListaComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
