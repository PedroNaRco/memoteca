import { TestBed } from '@angular/core/testing';

import { ServicePensamento } from './service-pensamento';

describe('ServicePensamento', () => {
  let service: ServicePensamento;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ServicePensamento);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
