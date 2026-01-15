import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PostClient3Component } from './post-client-3.component';

describe('PostClient3Component', () => {
  let component: PostClient3Component;
  let fixture: ComponentFixture<PostClient3Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PostClient3Component]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PostClient3Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
