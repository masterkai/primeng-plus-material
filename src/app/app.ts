import { Component, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { InputTextModule } from 'primeng/inputtext';

@Component({
  selector: 'app-root',
  imports: [
    MatButtonModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    ButtonModule,
    CardModule,
    InputTextModule
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('primeng-plus-material');
  protected readonly materialName = signal('');
  protected readonly primeText = signal('');
  protected readonly materialClicks = signal(0);
  protected readonly primeClicks = signal(0);

  protected setMaterialName(value: string): void {
    this.materialName.set(value);
  }

  protected setPrimeText(value: string): void {
    this.primeText.set(value);
  }

  protected incrementMaterial(): void {
    this.materialClicks.update((value) => value + 1);
  }

  protected incrementPrime(): void {
    this.primeClicks.update((value) => value + 1);
  }
}
