import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { ChatBotComponent } from './components/chat-bot/chat-bot.component';
import { LightQueryComponent } from './components/light-query/light-query.component';
import { WaterQueryComponent } from './components/water-query/water-query.component';
import { RoadQueryComponent } from './components/road-query/road-query.component';
import { FoodQueryComponent } from './components/food-query/food-query.component';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

@NgModule({
  declarations: [
    AppComponent,
    ChatBotComponent,
    LightQueryComponent,
    WaterQueryComponent,
    RoadQueryComponent,
    FoodQueryComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    HttpClientModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
