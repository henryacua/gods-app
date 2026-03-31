import type { Role } from '@/constants/roles';

/** JWT payload after decode (matches home-ms AuthPayload + standard claims). */
export interface DecodedToken {
  email: string;
  sub: number;
  roles: Role[];
  storeId: number | null;
  organizationId: number | null;
  iat: number;
  exp: number;
}

export interface LoginInput {
  email: string;
  password: string;
}

/** GraphQL CreateUserDto shape for `addNewUser`. */
export interface RegisterInput {
  name: string;
  surname: string;
  email: string;
  password: string;
  phone: string;
  /** ISO 8601 date string for GraphQL DateTime */
  birthday: string;
  terms: boolean;
  roles?: Role[];
}
