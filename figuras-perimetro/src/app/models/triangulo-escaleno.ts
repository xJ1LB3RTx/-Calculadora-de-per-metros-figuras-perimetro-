import { FiguraGeometrica } from './figura-geometrica';

export class TrianguloEscaleno extends FiguraGeometrica {
  constructor(
    protected ladoA: number,
    protected ladoB: number,
    protected ladoC: number,
    nombre = 'Triángulo Escaleno'
  ) {
    super(nombre);
  }

  calcularPerimetro(): number {
    return this.ladoA + this.ladoB + this.ladoC;
  }
}
