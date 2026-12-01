import { TestBed } from '@angular/core/testing';

import { ConfS } from './conf-s';

describe('ConfS', () => {
  let service: ConfS;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ConfS);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
