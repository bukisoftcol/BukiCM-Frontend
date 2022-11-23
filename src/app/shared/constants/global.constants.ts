export const AUTH_KEYS = {
  token: sessionStorage.getItem("token") || "",
  idUser: sessionStorage.getItem("idGlobalUser") || "",
  idRol: sessionStorage.getItem("idGlobalRol") || "",
};