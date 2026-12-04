import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { TripData } from '../services/trip-data';
import { Trip } from '../models/trip';

@Component({
  selector: 'app-edit-trip',
  standalone: false,
  templateUrl: './edit-trip.html',
  styleUrl: './edit-trip.css'
})
export class EditTrip implements OnInit {

  private formBuilder = inject(FormBuilder);
  private tripData = inject(TripData);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private cdr = inject(ChangeDetectorRef);

  message = '';
  loaded = false;

  editForm = this.formBuilder.group({
    code: ['', Validators.required],
    name: ['', Validators.required],
    length: ['', Validators.required],
    start: ['', Validators.required],
    resort: ['', Validators.required],
    perPerson: ['', Validators.required],
    image: ['', Validators.required],
    description: ['', Validators.required]
  });

  ngOnInit(): void {
    const tripCode = this.route.snapshot.paramMap.get('tripCode');

    if (tripCode) {
      this.tripData.getTrip(tripCode).subscribe({
        next: (data) => {
          const trip = Array.isArray(data) ? data[0] : data;

          if (!trip) {
            this.message = 'Trip not found.';
            this.cdr.detectChanges();
            return;
          }

          this.editForm.patchValue({
            ...trip,
            start: String(trip.start).substring(0, 10)
          });

          this.loaded = true;
          this.cdr.detectChanges();
        },
        error: (error) => {
          console.error(error);
          this.message = 'Unable to retrieve trip.';
          this.cdr.detectChanges();
        }
      });
    }
  }

  onSubmit(): void {
    if (!this.loaded || this.editForm.invalid) {
      return;
    }

    this.tripData.updateTrip(
      this.editForm.getRawValue() as unknown as Trip
    ).subscribe({
      next: () => {
        this.router.navigate(['/']);
      },
      error: (error) => {
        console.error(error);
        this.message = 'Unable to update trip.';
        this.cdr.detectChanges();
      }
    });
  }

  cancel(): void {
    this.router.navigate(['/']);
  }
}