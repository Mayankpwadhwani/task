import { NgModule } from "@angular/core";
import { ProductComponent } from "./product.component";
import { FilterComponent } from "./filter/filter.component";
import { SharedModule } from "../shared/shared.module";



@NgModule({
    declarations:[
        ProductComponent,FilterComponent
    ],
    exports:[
        ProductComponent,FilterComponent
    ],
    imports:[SharedModule]
})



export class ProductModule{

}