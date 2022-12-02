import { TestBed } from '@angular/core/testing';

import { Interceptor.HttpService } from './interceptor.http.service';

describe('Interceptor.HttpService', () => {
  let service: Interceptor.HttpService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Interceptor.HttpService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
