import { DatePipe } from "@angular/common";
import { Component, OnInit, inject } from "@angular/core";
import { APP_CONFIG } from "../../core/config/app-config";
import { HealthService, HealthStatus } from "../../core/services/health.service";

@Component({
  selector: 'app-system-status',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './system-status.component.html',
  styleUrl: './system-status.component.scss'
})
export class SystemStatusComponent  implements OnInit{
  private readonly healthService = inject(HealthService);

  readonly apiBaseUrl = inject(APP_CONFIG).apiBaseUrl;
  apiStatus: HealthStatus | 'Checking' = 'Checking';
  lastCheckedAt: Date | null = null;

  ngOnInit(): void {
    this.checkHealth();
  }

  checkHealth(): void{
    this.apiStatus = 'Checking';

    this.healthService.checkApi().subscribe((status)=>{
      this.apiStatus = status;
      this.lastCheckedAt = new Date();
    })
  }

}
