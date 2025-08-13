import { Component } from '@angular/core';

@Component({
  selector: 'app-temp-converter',
  standalone: false,
  templateUrl: './temp-converter.html',
  styleUrl: './temp-converter.css'
})
export class TempConverter {
 valueInF: number = 103;
  valueInC: number = 45;
}
