import { TestBed } from '@angular/core/testing';

import { ProfileOption } from './profile-option';

describe('ProfileOption', () => {
  let service: ProfileOption;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ProfileOption);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
