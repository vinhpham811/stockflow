import { InjectionToken  } from "@angular/core";

/**
 * Cấu hình đọc từ /config.json LÚC CHẠY (không phải lúc build).
 * Nhờ vậy cùng 1 Docker image chạy được ở local và trên Azure, chỉ khác config.json.
 */
export interface AppConfig{
    apiBaseUrl: string;
}

export const APP_CONFIG = new InjectionToken<AppConfig>('APP_CONFIG');