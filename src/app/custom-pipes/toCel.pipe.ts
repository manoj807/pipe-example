import { Pipe, PipeTransform } from "@angular/core";

@Pipe({
    name: 'toCel',
    standalone: false
})
export class ToCelPipes implements PipeTransform
{
    transform(fTem:number)
    {
        const c= (fTem-32)/ 1.8;

        return c.toFixed(2)+ ' °C';
    }
}