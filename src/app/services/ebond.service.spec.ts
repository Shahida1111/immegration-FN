import { TestBed } from '@angular/core/testing';

import { EbondService } from './ebond.service';

describe('EbondService', () => {
  let service: EbondService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EbondService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
