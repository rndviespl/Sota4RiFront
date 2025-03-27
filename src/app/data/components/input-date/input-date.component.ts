import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {TuiDay} from '@taiga-ui/cdk';
import {TuiInputDateModule, TuiNamedDay} from '@taiga-ui/legacy';
@Component({
  selector: 'app-input-date',
  imports: [FormsModule, TuiInputDateModule],
  templateUrl: './input-date.component.html',
  styleUrl: './input-date.component.css'
})
export class InputDateComponent {
  protected from: TuiDay | null = null;
  protected to: TuiDay | null = null;
  protected min = new TuiDay(2017, 9, 4);
  protected max = TuiDay.currentLocal();
  protected items = [new TuiNamedDay(TuiDay.currentLocal(), 'Until today')];
}
