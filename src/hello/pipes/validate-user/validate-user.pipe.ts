import {
  ArgumentMetadata,
  HttpException,
  HttpStatus,
  Injectable,
  PipeTransform,
} from '@nestjs/common';

// Definir la interfaz para el resultado transformado
interface ValidatedUserData {
  name: string;
  age: number;
}

@Injectable()
export class ValidateUserPipe implements PipeTransform {
  transform(value: unknown, metadata: ArgumentMetadata): ValidatedUserData {
    console.log('value', value);
    console.log('metadata', metadata);

    // Type guard para verificar que value es un objeto
    if (!this.isObject(value)) {
      throw new HttpException(
        'Query parameters must be an object',
        HttpStatus.BAD_REQUEST,
      );
    }

    // Type guard para verificar que tiene las propiedades requeridas
    if (!this.hasRequiredProperties(value)) {
      throw new HttpException(
        'Name and age are required query parameters',
        HttpStatus.BAD_REQUEST,
      );
    }

    // Validar que name sea un string no vacío
    if (typeof value.name !== 'string' || value.name.trim().length === 0) {
      throw new HttpException(
        'Name must be a non-empty string',
        HttpStatus.BAD_REQUEST,
      );
    }

    // Validar y convertir age a number
    const ageNumber = parseInt(String(value.age), 10);
    if (isNaN(ageNumber) || ageNumber <= 0) {
      throw new HttpException(
        'Age must be a positive number',
        HttpStatus.BAD_REQUEST,
      );
    }

    return {
      name: value.name.trim(),
      age: ageNumber,
    };
  }

  // Type guard para verificar que es un objeto
  private isObject(value: unknown): value is Record<string, unknown> {
    return typeof value === 'object' && value !== null;
  }

  // Type guard para verificar que tiene las propiedades requeridas
  private hasRequiredProperties(
    value: Record<string, unknown>,
  ): value is Record<string, unknown> & { name: unknown; age: unknown } {
    return 'name' in value && 'age' in value;
  }
}
