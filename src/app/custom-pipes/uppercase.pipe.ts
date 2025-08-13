import { Pipe, PipeTransform } from "@angular/core";

@Pipe({
    name: 'upper',
    standalone: false
})
export class UppercasePipe implements PipeTransform 
{
  
    transform(value: string): string 
    {
       console.log("using uppercase pipe "+value);
       return value.toUpperCase();
    }

}