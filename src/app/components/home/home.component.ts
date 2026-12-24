import { Component, ChangeDetectionStrategy } from '@angular/core';

import { MatTabsModule } from '@angular/material/tabs';
import { AllComponent } from '../all/all.component';
import { FavoritesComponent } from '../favorites/favorites.component';

@Component({
  selector: 'app-home',
  imports: [
    AllComponent,
    FavoritesComponent,
    MatTabsModule
  ],
  templateUrl: './home.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./home.component.scss']
})
export class HomeComponent {}
