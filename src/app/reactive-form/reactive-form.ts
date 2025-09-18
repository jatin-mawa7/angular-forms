import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule, FormBuilder} from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-reactive-form',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './reactive-form.html',
  styleUrl: './reactive-form.css'
})

export class ReactiveForm{
    form: FormGroup;

    constructor(private fb: FormBuilder) {
      this.form = this.fb.group({
        firstName: ['', [Validators.required, Validators.minLength(3)]],
        lastName: ['', [Validators.required, Validators.minLength(3)]],
        email: ['', [Validators.required, Validators.email]],
        mobile: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]]
      });
    }
    

    onSubmit() {
      if (this.form.valid) {
        console.log('Reactive-Form Data:', this.form.value);
        alert('Reactive-Form Submitted Successfully!');
        this.form.reset();
      }else {
        this.form.markAllAsTouched();
        console.log('Form is invalid');
      }
    }
  }

  
  