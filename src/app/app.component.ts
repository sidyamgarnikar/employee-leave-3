import { Component, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'employee-leave-3';
  fromDate: string='';
  toDate: string='';
  submittedData: any = null;

  @ViewChild('empForm') empForm!: NgForm

  onsubmit(){
    if(this.empForm.valid){
      this.submittedData = { ...this.empForm.value };
      console.log('Submitted', this.submittedData);
      this.empForm.resetForm();
      this.fromDate = '';
      this.toDate = '';
    }
  }

  fromToDate(){
    return this.fromDate && this.toDate? new Date(this.fromDate) > new Date(this.toDate) : false
  }

  getDays(from: string, to: string){
    if(!from || !to) return 0;
    const a = new Date(from);
    const b = new Date(to);
    const diff = Math.ceil((b.getTime() - a.getTime()) / (1000 * 60 * 60 * 24)) + 1;
    return diff > 0 ? diff : 0;
  }
}
