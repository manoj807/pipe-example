import { Component, EventEmitter } from '@angular/core';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-async-pipe',
  standalone: false,
  templateUrl: './async-pipe.html',
  styleUrl: './async-pipe.css'
})
export class AsyncPipe {
    booleanOb=new Observable<boolean>(observer => {
        setTimeout(() => {
            observer.next(true);
            observer.complete();
        }, 2000);
    });

    eventEmitter = new EventEmitter<string>();

   
 couterFirst=0
    asyncPipe=new Observable<string>(observer => {
       
        setInterval(() => {
            this.couterFirst++;
            observer.next(`Counter: ${this.couterFirst}`);
        }, 1000);
    })

     couter=0
    emitValue()
     {
        this.eventEmitter.emit("this is a value from event emitte::"+this.couter); 
        this.couter++;

     }

    
    
}
