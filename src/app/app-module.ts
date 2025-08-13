import { NgModule, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { DatePipe } from './pipes-examples/date-pipe/date-pipe';
import { ImportentPipes } from './pipes-examples/importent-pipes/importent-pipes';
import { UppercasePipe } from './custom-pipes/uppercase.pipe';
import { MyDatePipe } from './custom-pipes/myDate.pipe';
import { ToCelPipes } from './custom-pipes/toCel.pipe';
import { TempConverter } from './pipes-examples/temp-converter/temp-converter';
import { tempConverter } from './custom-pipes/tempConverter.pipe';
import { AsyncPipe } from './pipes-examples/async-pipe/async-pipe';


@NgModule({
  declarations: [
    App,
    DatePipe,
    ImportentPipes,
    UppercasePipe,
    MyDatePipe,
    ToCelPipes,
    TempConverter,
    tempConverter,
    AsyncPipe
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    CommonModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection()
  ],
  bootstrap: [App]
})
export class AppModule { }
