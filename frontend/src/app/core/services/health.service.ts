import { HttpClient } from "@angular/common/http";
import { Injectable, inject } from "@angular/core";
import { Observable, catchError, map, of } from "rxjs";
import { APP_CONFIG } from "../config/app-config";

export type HealthStatus = 'Healthy' | 'Unhealthy';

@Injectable({providedIn: 'root'})
export class HealthService{
  private readonly http= inject(HttpClient);
  private readonly config = inject(APP_CONFIG);

    /** Gọi /health/ready của API. Lỗi bất kỳ (503, mất mạng...) đều coi là Unhealthy. */
    checkApi(): Observable<HealthStatus>{
      return this.http
      .get(`${this.config.apiBaseUrl}/health/ready`,{responseType:'text'})
      .pipe(
        map(():HealthStatus => 'Healthy'),
        catchError(()=> of<HealthStatus>('Unhealthy'))
      )
    }
}
