export interface User {
  username: string;
  password: string;
  description: string;
}

export const USERS = {
  STANDARD: {
    username: 'standard_user',
    password: 'secret_sauce',
    description: 'Standard user with full access',
  },
  LOCKED_OUT: {
    username: 'locked_out_user',
    password: 'secret_sauce',
    description: 'User that is locked out',
  },
  PROBLEM: {
    username: 'problem_user',
    password: 'secret_sauce',
    description: 'User that encounters UI issues',
  },
  PERFORMANCE_GLITCH: {
    username: 'performance_glitch_user',
    password: 'secret_sauce',
    description: 'User that experiences slow performance',
  },
  ERROR: {
    username: 'error_user',
    password: 'secret_sauce',
    description: 'User that encounters errors',
  },
  VISUAL: {
    username: 'visual_user',
    password: 'secret_sauce',
    description: 'User that sees visual inconsistencies',
  },
} as const satisfies Record<string, User>;

export const INVALID_USERS = {
  WRONG_PASSWORD: {
    username: 'standard_user',
    password: 'wrong_password',
    description: 'Valid username with wrong password',
  },
  WRONG_USERNAME: {
    username: 'invalid_user',
    password: 'secret_sauce',
    description: 'Invalid username with valid password',
  },
  EMPTY_CREDENTIALS: {
    username: '',
    password: '',
    description: 'Empty username and password',
  },
  EMPTY_USERNAME: {
    username: '',
    password: 'secret_sauce',
    description: 'Empty username only',
  },
  EMPTY_PASSWORD: {
    username: 'standard_user',
    password: '',
    description: 'Empty password only',
  },
} as const satisfies Record<string, User>;
