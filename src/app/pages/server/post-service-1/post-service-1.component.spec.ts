import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PostService1Component } from './post-service-1.component';

describe('PostService1Component', () => {
  let component: PostService1Component;
  let fixture: ComponentFixture<PostService1Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PostService1Component]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PostService1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
