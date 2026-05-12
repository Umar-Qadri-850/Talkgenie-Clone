import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { authenticsGuardGuard } from './authentics-guard-guard';

describe('authenticsGuardGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) => 
      TestBed.runInInjectionContext(() => authenticsGuardGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
