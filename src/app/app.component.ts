import { Component } from '@angular/core';
import{FormBuilder, Validators,FormGroup,FormArray,FormControl } from '@angular/forms';
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  form: FormGroup;
  submit = false;

  formData: any[] = [];

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      FirstName: ['', Validators.required],
      LastName: ['', Validators.required],
      gender: [''],
      // skills: ['', Validators.required],  
      technology: [''],
      skill: ['', Validators.required],
      mark: ['', Validators.required],
      skills2: this.fb.array([]),
    });
  }

  get f() {
    return this.form.controls;
  }

  

  get skills2(): FormArray {
    return this.form.get('skills2') as FormArray;
  }

  createskillGroup(): FormGroup {
    return this.fb.group({
      skills: [''],
      mark: ['']
    });
  }

  addskill() {
    this.skills2.push(this.createskillGroup());
  }

  onsubmit(value: any) {

    this.submit = true;
    if (this.form.invalid) {
      return;
    } else {
      // console.log(this.form.value);
       this.formData.push(this.form.value)
       console.log(this.formData)
       this.form.reset()
       
       
      
      
     
    }
  }

  
  // onSkillChange(event: any, skill: string) {
  //   console.log(skill)
  //   if (event.target.checked) {
  //     this.skills.push(new FormControl(skill));
  //   } else {
  //     const index = this.skills.controls.findIndex(x => x.value === skill);
  //     this.skills.removeAt(index);
      
  //   }
  // }

ONedit(form: any){
  // this.form.reset(); 
  console.log(form)
  this.form.patchValue({
    FirstName: form.FirstName,
    LastName: form.LastName,
    gender: form.gender,
    technology: form.technology,
    skill: form.skill,
    mark: form.mark,
    skills:form.skills
    
  });
  
}
}

