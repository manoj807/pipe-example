import { Pipe, PipeTransform } from "@angular/core";

@Pipe({
name: 'myDate',
standalone: false,
})
export class MyDatePipe implements PipeTransform
 {
    transform(value: Date) {

        return value.toLocaleString()
        
    }
}