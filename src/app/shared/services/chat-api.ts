import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';
import { CannedAnswer } from '../models/chat.models';

@Injectable({
  providedIn: 'root',
})
export class ChatApi {
  private http = inject(HttpClient);
  private baseUrl = environment.apiURL;

  getRecent(): Observable<CannedAnswer[]> {
    return this.http.get<CannedAnswer[]>(`${this.baseUrl}/answers`);
  }
}
