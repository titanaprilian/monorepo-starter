import { describe, expect, expectTypeOf, it } from 'vitest';
import * as contracts from '../../src';
import {
  EmailAlreadyRegisteredError,
  InvalidCredentialsError,
  type AuthResult,
  type AuthenticationService,
  type RefreshTokenInput,
  type RegisterInput,
  type User,
  type VerifyCredentialsInput,
} from '../../src';

describe('auth contract errors', () => {
  it('creates EmailAlreadyRegisteredError with message', () => {
    const error = new EmailAlreadyRegisteredError('test@example.com');
    expect(error.message).toBe('email already registered: test@example.com');
    expect(error.name).toBe('EmailAlreadyRegisteredError');
  });

  it('creates InvalidCredentialsError with message', () => {
    const error = new InvalidCredentialsError();
    expect(error.message).toBe('invalid email or password');
    expect(error.name).toBe('InvalidCredentialsError');
  });
});

describe('contracts surface', () => {
  it('does not export placeholder Dummy values', () => {
    expect('DUMMY_VALUE' in contracts).toBe(false);
  });

  it('defines strongly typed AuthenticationService methods', () => {
    expectTypeOf<Parameters<AuthenticationService['register']>>().toEqualTypeOf<
      [RegisterInput]
    >();
    expectTypeOf<ReturnType<AuthenticationService['register']>>().toEqualTypeOf<
      Promise<AuthResult>
    >();

    expectTypeOf<
      Parameters<AuthenticationService['verifyCredentials']>
    >().toEqualTypeOf<[VerifyCredentialsInput]>();
    expectTypeOf<
      ReturnType<AuthenticationService['verifyCredentials']>
    >().toEqualTypeOf<Promise<AuthResult>>();

    expectTypeOf<
      Parameters<AuthenticationService['getUserProfile']>
    >().toEqualTypeOf<[string]>();
    expectTypeOf<
      ReturnType<AuthenticationService['getUserProfile']>
    >().toEqualTypeOf<Promise<User>>();

    expectTypeOf<Parameters<AuthenticationService['logout']>>().toEqualTypeOf<
      [string]
    >();
    expectTypeOf<ReturnType<AuthenticationService['logout']>>().toEqualTypeOf<
      Promise<void>
    >();

    expectTypeOf<
      Parameters<AuthenticationService['logoutAll']>
    >().toEqualTypeOf<[string]>();
    expectTypeOf<
      ReturnType<AuthenticationService['logoutAll']>
    >().toEqualTypeOf<Promise<void>>();

    expectTypeOf<Parameters<AuthenticationService['refresh']>>().toEqualTypeOf<
      [string | RefreshTokenInput]
    >();
    expectTypeOf<ReturnType<AuthenticationService['refresh']>>().toEqualTypeOf<
      Promise<AuthResult>
    >();
  });
});
