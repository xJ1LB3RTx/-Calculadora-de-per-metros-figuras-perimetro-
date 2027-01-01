import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardSubtitle,
  IonCardContent,
  IonImg,
  IonSegment,
  IonSegmentButton,
  IonLabel,
  IonItem,
  IonInput,
  IonButton,
  IonText,
} from '@ionic/angular';

type TipoTriangulo = 'escaleno' | 'equilatero';

@Component({
  selector: 'app-triangulo',
  templateUrl: './triangulo.component.html',
  styleUrls: ['./triangulo.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardSubtitle,
    IonCardContent,
    IonImg,
    IonSegment,
    IonSegmentButton,
    IonLabel,
    IonItem,
    IonInput,
    IonButton,
    IonText,
  ],
})
export class TrianguloComponent {
  tipo: TipoTriangulo = 'escaleno';
  lado: number | null = null;
  ladoA: number | null = null;
  ladoB: number | null = null;
  ladoC: number | null = null;

  perimetro: number | null = null;
  nombreFigura = 'Triángulo escaleno';
  mostrarResultado = false;

  onTipoChange(): void {
    this.perimetro = null;
    this.mostrarResultado = false;
    this.nombreFigura =
      this.tipo === 'equilatero' ? 'Triángulo equilátero' : 'Triángulo escaleno';
  }

  calcular(): void {
    this.mostrarResultado = false;
    this.perimetro = null;

    if (this.tipo === 'equilatero') {
      if (this.lado === null || Number.isNaN(this.lado) || this.lado <= 0) {
        return;
      }
      this.nombreFigura = 'Triángulo equilátero';
      this.perimetro = 3 * this.lado;
      this.mostrarResultado = true;
      return;
    }

    if (
      this.ladoA === null ||
      this.ladoB === null ||
      this.ladoC === null ||
      [this.ladoA, this.ladoB, this.ladoC].some((v) => Number.isNaN(v) || v <= 0)
    ) {
      return;
    }

    this.nombreFigura = 'Triángulo escaleno';
    this.perimetro = this.ladoA + this.ladoB + this.ladoC;
    this.mostrarResultado = true;
  }
}
