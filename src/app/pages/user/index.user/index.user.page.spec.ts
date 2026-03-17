import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IndexUserPage } from './index.user.page';

describe('IndexUserPage', () => {
  let component: IndexUserPage;
  let fixture: ComponentFixture<IndexUserPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(IndexUserPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
