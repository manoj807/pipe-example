import { Component } from '@angular/core';

@Component({
  selector: 'app-date-pipe',
  standalone: false,
  templateUrl: './date-pipe.html',
  styleUrl: './date-pipe.css'
})
export class DatePipe {
 title = 'Date Pipe Example';
 todayDate = new Date();
}

/*

expression | pipename : parameters

*/
