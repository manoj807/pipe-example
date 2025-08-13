import {Pipe, PipeTransform} from "@angular/core";

@Pipe({
    name: 'tempConverter',
    standalone: false
})
export  class tempConverter implements PipeTransform{
    transform(value: number,  temp:String) {

        if(temp==='C'){
            //convert to celsius
            return ((value - 32) / 1.8).toFixed(2) + ' °C';
        } else if(temp==='F'){
            //convert to fahrenheit
            return (value * 1.8 + 32).toFixed(2) + ' °F';
        }

        return null;
  
    }   
}