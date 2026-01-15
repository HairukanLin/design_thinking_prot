import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PostClient2Component } from './post-client-2.component';

describe('PostClient2Component', () => {
  let component: PostClient2Component;
  let fixture: ComponentFixture<PostClient2Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PostClient2Component]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PostClient2Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
