import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
import { Observable, tap } from 'rxjs';

@Injectable()
export class DurationInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    //console.log('In First Interceptor');
    const dateIn = Date.now();
    console.log('request created At :', dateIn);
    
    return next.handle().pipe(
      tap(()=>{
        const dateOut = Date.now();
        console.log('request end At : ', dateOut);
        console.log(`request duration : ${dateOut - dateIn} ms`);
        
        
      })
    );
  }
}
