import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { environment } from '../../../environments/environment';

import { ChatApi } from './chat-api';

describe('ChatApi', () => {
  let service: ChatApi;
  let httpTestingController: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideZonelessChangeDetection(), provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(ChatApi);
    httpTestingController = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpTestingController.verify();
  });

  it('should fetch recent answers', () => {
    const answers = [
      {
        id: 'answer-1',
        text: 'Example travel answer',
        sources: [{ id: 1, title: 'Travel', snippet: 'Relevant topics', location: '[1]' }],
      },
    ];

    service.getRecent().subscribe((result) => {
      expect(result).toEqual(answers);
    });

    const request = httpTestingController.expectOne(`${environment.apiURL}/answers`);
    expect(request.request.method).toBe('GET');
    request.flush(answers);
  });
});
