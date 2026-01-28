import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PantallaPage } from './pantalla.page';

describe('PantallaPage', () => {
  let component: PantallaPage;
  let fixture: ComponentFixture<PantallaPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(PantallaPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
