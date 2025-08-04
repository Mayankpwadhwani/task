
import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { MatButtonModule } from "@angular/material/button";
import { MatCardModule } from "@angular/material/card";
import { MatCheckboxModule } from "@angular/material/checkbox";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatSnackBarModule } from "@angular/material/snack-bar";
import { MatToolbarModule } from "@angular/material/toolbar";
import { TableComponent } from './table/table.component';
import {MatTableModule} from '@angular/material/table';


@NgModule({
    declarations:[
    TableComponent
  ],
    exports:[TableComponent,FormsModule,MatButtonModule,MatToolbarModule,MatCardModule,MatInputModule,MatSnackBarModule,MatFormFieldModule,MatCheckboxModule,CommonModule],
    imports:[MatTableModule,FormsModule,MatButtonModule,MatToolbarModule,MatCardModule,MatInputModule,MatSnackBarModule,MatFormFieldModule,MatCheckboxModule,CommonModule]

})
export class SharedModule{

}