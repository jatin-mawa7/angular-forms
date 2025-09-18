import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgForm, FormsModule } from '@angular/forms';

@Component({
  selector: 'app-template-form',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './template-form.html',
  styleUrl: './template-form.css'
})
export class TemplateForm {
  onSubmit(f: NgForm) {
    if (f.valid) {
      console.log('Template-Form Data:', f.value);
      alert('Template-Form Submitted Successfully!');
      f.resetForm();
    }
  }
}
