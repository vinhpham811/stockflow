import { ComponentFixture, TestBed } from "@angular/core/testing";
import { Subject,of } from "rxjs";
import { APP_CONFIG } from "../../core/config/app-config";
import { HealthService, HealthStatus } from "../../core/services/health.service";
import { SystemStatusComponent } from "./system-status.component";

describe('SystemStatusComponent',()=>{
  let fixture: ComponentFixture<SystemStatusComponent>;
  let healthServiceMock:{ checkApi: jest.Mock};

  const getText = (testId: string): string =>
    (fixture.nativeElement as HTMLElement).querySelector(`[data-testid="${testId}"]`)?.textContent?.trim() ?? '';

  const getButton = (): HTMLButtonElement=>
    (fixture.nativeElement as HTMLElement).querySelector(`[data-testid="check-button"]`) as HTMLButtonElement;

  beforeEach(async()=>{
    healthServiceMock = {checkApi: jest.fn().mockReturnValue(of('Healthy'))}

    await TestBed.configureTestingModule({
      imports: [SystemStatusComponent],
      providers:[
        {provide: HealthService, useValue: healthServiceMock},
        {provide: APP_CONFIG, useValue: { apiBaseUrl: 'https://api.test' }}
      ]
    }).compileComponents();

    fixture= TestBed.createComponent(SystemStatusComponent);

  })

  it('should check health on init and show Healthy',()=>{
    fixture.detectChanges();  // gọi ngOnInit

    expect(healthServiceMock.checkApi).toHaveBeenCalledTimes(1);
    expect(getText('api-status')).toBe('Healthy');
    expect(fixture.componentInstance.lastCheckedAt).not.toBeNull();
  })

  it('should show Unhealthy when API is down', () => {
    healthServiceMock.checkApi.mockReturnValue(of('Unhealthy'));

    fixture.detectChanges();

    expect(getText('api-status')).toBe('Unhealthy');
  });

  it('should show the API url from config', () => {
    fixture.detectChanges();

    expect(getText('api-url')).toBe('https://api.test');
  });

  it('should show Checking and disable the button while waiting',()=>{
    const pending = new Subject<HealthStatus>();
    healthServiceMock.checkApi.mockReturnValue(pending.asObservable());

    fixture.detectChanges();

    expect(getText('api-status')).toBe('Checking');
    expect(getButton().disabled).toBe(true);

    pending.next('Healthy')
    fixture.detectChanges();

    expect(getText('api-status')).toBe('Healthy');
    expect(getButton().disabled).toBe(false);

  })

  it('should check again when the button is clicked',()=>{
    fixture.detectChanges();

    getButton().click();
    fixture.detectChanges();

    expect(healthServiceMock.checkApi).toHaveBeenCalledTimes(2);

  })

})



