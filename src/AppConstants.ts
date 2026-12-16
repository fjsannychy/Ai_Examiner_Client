const apiBaseUrl =
  (import.meta.env.VITE_API_BASE_URL as string | undefined)?.trim() ||
  "https://aiexaminerwebapp-bjcwggf3dmgydse6.canadacentral-01.azurewebsites.net/api";

const fileServerUrl =
  (import.meta.env.VITE_FILE_SERVER_URL as string | undefined)?.trim() ||
  apiBaseUrl.replace(/\/api\/?$/, "") ||
  "https://aiexaminerwebapp-bjcwggf3dmgydse6.canadacentral-01.azurewebsites.net";

export const AppConstants = {
  APIBaseUrl: apiBaseUrl.replace(/\/+$/, ""),
  FileServerUrl: fileServerUrl.replace(/\/+$/, ""),
  RefreshTokenInterval: 5 * 60 * 1000, // 5 mins
};