import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { TripListing } from './trip-listing/trip-listing';
import { TripCard } from './trip-card/trip-card';
import { provideHttpClient } from '@angular/common/http';
import { AddTrip } from './add-trip/add-trip';
import { ReactiveFormsModule } from '@angular/forms';
import { EditTrip } from './edit-trip/edit-trip';

@NgModule({
  declarations: [App, TripListing, TripCard, AddTrip, EditTrip],
  imports: [BrowserModule, AppRoutingModule, ReactiveFormsModule],
  providers: [provideBrowserGlobalErrorListeners(), provideHttpClient()],
  bootstrap: [App],
})
export class AppModule {}
