import { provideHttpClient } from "@angular/common/http";
import { HttpTestingController, provideHttpClientTesting } from "@angular/common/http/testing";
import { TestBed } from "@angular/core/testing";
import { APP_CONFIG } from "../config/app-config";
import { HealthService,HealthStatus } from "./health.service";

describe ('HealthService', ()=>{
  const healthUrl = 'https://api.test/health/ready';
  let service: HealthService;
  let httpMock: HttpTestingController;

  beforeEach(()=>{
    TestBed.configureTestingModule({
      providers:[
        provideHttpClient(),
        provideHttpClientTesting(),
        {provide: APP_CONFIG, useValue: {apiBaseUrl:'https://api.test' }}
      ]
    });

    service = TestBed.inject(HealthService);
    httpMock = TestBed.inject(HttpTestingController);
  })

  afterEach(()=>{
    // Đảm bảo không còn request nào chưa được kiểm
    httpMock.verify();
  })

  it("should return Healthy when API respon 200",()=>{
    let result: HealthStatus|undefined;

    service.checkApi().subscribe((status)=>(result=status));

    const request = httpMock.expectOne(healthUrl);
    expect(request.request.method).toBe('GET');
    request.flush('Healthy')

    expect(result).toBe('Healthy');
  })

  it('should return Unhealthy when API responds 503',()=>{
    let result: HealthStatus | undefined;
    service.checkApi().subscribe((status) => (result = status));

    httpMock.expectOne(healthUrl).flush('Unhealthy', { status: 503, statusText: 'Service Unavailable' });

    expect(result).toBe('Unhealthy');

  })

    it('should return Unhealthy when network fails', () => {
    let result: HealthStatus | undefined;
    service.checkApi().subscribe((status) => (result = status));

    httpMock.expectOne(healthUrl).error(new ProgressEvent('error'));

    expect(result).toBe('Unhealthy');
  });

})
