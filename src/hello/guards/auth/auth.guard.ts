import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Observable } from 'rxjs';
import { Request } from 'express'; // Importa Request de express

@Injectable()
export class AuthGuard implements CanActivate {
  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    const request = context.switchToHttp().getRequest<Request>(); // Usa genérico en lugar de 'as'
    console.log('AuthGuard - Request URL:', request.url);

    // Aquí puedes agregar tu lógica de autenticación
    // Por ejemplo, verificar un token en los headers

    if (request.url === '/greet') return false; // Bloquea el acceso a la ruta /greet
    if (!request.headers.authorization) return false; // Usa dot notation en lugar de bracket notation

    return true;
  }
}
