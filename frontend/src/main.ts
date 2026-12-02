import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';
import { APP_CONFIG, AppConfig } from './app/core/config/app-config';

// Đọc config.json trước, sau đó mới khởi động Angular
fetch('/config.json')
  .then((response)=>{
    if(!response.ok){
      throw new Error(`Cannot load config.json (HTTP ${response.status})`);
    }
    return response.json() as Promise<AppConfig>;
  })
  .then((config) =>
    bootstrapApplication(AppComponent,{
      ...appConfig,
      providers: [...appConfig.providers, {provide: APP_CONFIG, useValue: config}]
    })
  )
  .catch((error) => console.error('Application failed to start', error))
