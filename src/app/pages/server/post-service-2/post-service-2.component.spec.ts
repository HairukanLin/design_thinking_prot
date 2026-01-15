import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PostService2Component } from './post-service-2.component';

describe('PostService2Component', () => {
  let component: PostService2Component;
  let fixture: ComponentFixture<PostService2Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PostService2Component]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PostService2Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
