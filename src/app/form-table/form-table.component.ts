import { Component, EventEmitter, Input,Output, SimpleChange, SimpleChanges } from '@angular/core';
import { FormGroup, FormArray } from '@angular/forms'

@Component({
  selector: 'app-form-table',
  templateUrl: './form-table.component.html',
  styleUrls: ['./form-table.component.scss']
})
export class FormTableComponent {
  @Input() formData: any;
  // @Input() skills2: any = new FormArray([]);
 @Output() onedit=new EventEmitter

 editingIndex: number | null = null;
  ngOnChanges(changes: SimpleChanges){
   
    if (changes['formData']?.currentValue) {
      console.log('input',this.formData)
    }

  }
   edit(form:any){
      this.onedit.emit(form);
  }
  delete(index: number) {
    this.formData.splice(index, 1);
  }
}
