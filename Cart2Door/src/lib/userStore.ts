let currentUserRole: string = 'requester';

export const setUserRole = (role: string) => {
  currentUserRole = role;
};

export const getUserRole = (): string => {
  return currentUserRole;
};