import { Component } from '@angular/core';

@Component({
  selector: 'app-importent-pipes',
  standalone: false,
  templateUrl: './importent-pipes.html',
  styleUrl: './importent-pipes.css'
})
export class ImportentPipes {

  name="Manoj Kumar";
  description="This is a description of the important pipes in Angular. Pipes are used to transform data in templates, making it easier to display and format information.";
  itemPrice=45.4;
  ramPercentage=0.75;
  amount=45.2;
  csDate=new Date();

  convertToUpperCase(value: string): string {
    return value.toUpperCase();
  }
}


/*

2. uppercase- convert string into uppercase
3. lowercase- convert string into lowercase

4. slice : start : end(end is excluded)
extract start se lekar ke end-1

5. number: format number
synatx
  expression | number : digit information
  'min number of integer.min digit after fraction-max digit after fraction'
  '2.2-4'

6.percent- format the percentage value
  sytax :
    expression | percent :'digit-info'

7.currency : format currencies

expression | currency :'INR':true/false:digitInfo










*/
