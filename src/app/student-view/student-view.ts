import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-student-view',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './student-view.html',
  styleUrl: './student-view.scss',
})
export class StudentView {

}
