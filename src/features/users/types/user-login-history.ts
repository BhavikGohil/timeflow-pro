export interface UserLoginHistory {
  id: string;
  loginAt: string;
  logoutAt: string | null;
  ipAddress: string | null;
  browser: string | null;
  device: string | null;
  country: string | null;
}