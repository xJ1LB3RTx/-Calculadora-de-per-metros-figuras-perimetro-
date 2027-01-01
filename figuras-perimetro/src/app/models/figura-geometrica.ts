export abstract class FiguraGeometrica {
  constructor(protected nombre: string) {}

  getNombre(): string {
    return this.nombre;
  }

  abstract calcularPerimetro(): number;
}
