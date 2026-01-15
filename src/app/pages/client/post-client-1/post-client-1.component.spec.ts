import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PostClient1Component } from './post-client-1.component';

describe('PostClient1Component', () => {
  let component: PostClient1Component;
  let fixture: ComponentFixture<PostClient1Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PostClient1Component]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PostClient1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
