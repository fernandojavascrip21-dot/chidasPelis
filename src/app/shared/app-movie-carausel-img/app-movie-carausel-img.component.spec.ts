import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AppMovieCarauselImgComponent } from './app-movie-carausel-img.component';

describe('AppMovieCarauselImgComponent', () => {
  let component: AppMovieCarauselImgComponent;
  let fixture: ComponentFixture<AppMovieCarauselImgComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AppMovieCarauselImgComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AppMovieCarauselImgComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
