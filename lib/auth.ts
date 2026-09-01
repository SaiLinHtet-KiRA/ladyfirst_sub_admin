export function logout() {
  window.localStorage.removeItem("user");
  document.cookie = "auth_token=; path=/; max-age=0";
  window.location.reload();
}
