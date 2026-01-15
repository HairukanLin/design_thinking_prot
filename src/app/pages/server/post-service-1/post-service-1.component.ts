import { Component } from '@angular/core';
import {RouterLink} from '@angular/router';
import {NgOptimizedImage} from '@angular/common';

@Component({
  selector: 'app-post-service-1',
  standalone: true,
  imports: [RouterLink, NgOptimizedImage],
  templateUrl: './post-service-1.component.html',
  styleUrl: './post-service-1.component.css'
})
export class PostService1Component {

}
