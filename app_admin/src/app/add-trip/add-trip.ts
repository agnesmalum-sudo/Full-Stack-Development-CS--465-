import { Component, inject } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { TripData } from '../services/trip-data';
import { Trip } from '../models/trip';

@Component({
  selector: 'app-add-trip',
  standalone: false,
  templateUrl: './add-trip.html',
  styleUrl: './add-trip.css'
})
export class AddTrip {

  private formBuilder = inject(FormBuilder);
  private router = inject(Router);
  private tripData = inject(TripData);

  submitted = false;
  message = '';

  addForm = this.formBuilder.nonNullable.group({
    code: ['', Validators.required],
    name: ['', Validators.required],
    length: ['', Validators.required],
    start: ['', Validators.required],
    resort: ['', Validators.required],
    perPerson: ['', Validators.required],
    image: ['', Validators.required],
    description: ['', Validators.required]
  });

  onSubmit(): void {
    this.submitted = true;

    if (this.addForm.invalid) {
      return;
    }

    this.tripData.addTrip(
      this.addForm.getRawValue() as unknown as Trip
    ).subscribe({
      next: () => {
        this.router.navigate(['']);
      },
      error: (error) => {
        this.message = 'Unable to add trip.';
        console.error(error);
      }
    });
  }
}