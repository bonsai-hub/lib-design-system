import { inject, Injectable } from '@angular/core';
import { NzMessageService } from 'ng-zorro-antd/message';

/** Toasts bonsai : remplacent NzMessageService dans les fronts (même rendu, tokens de la lib). */
@Injectable({ providedIn: 'root' })
export class BhToastService {
  private readonly message = inject(NzMessageService);

  info(text: string): void {
    this.message.info(text, { nzDuration: 3500 });
  }

  success(text: string): void {
    this.message.success(text, { nzDuration: 3500 });
  }

  warning(text: string): void {
    this.message.warning(text, { nzDuration: 4500 });
  }

  error(text: string): void {
    this.message.error(text, { nzDuration: 5000 });
  }
}
