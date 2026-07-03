import { useStorage } from "@/utils/useStorage";

export function productRedirect(path) {
  const { deleteSession } = useStorage();

  const defaultRedirect = "/eService/#/open/aoa/Homepage";

  if (typeof window === "undefined") return;

  if (typeof path !== "string") {
    window.location.href = defaultRedirect;
  }

  if (path.startsWith("/open")) {
    window.location.href = "/eService/#/open/aoa/Homepage";
  } else if (path.startsWith("/apply")) {
    window.location.href = "/eService/#/apply/crl/LoanHomePage";
  } else {
    window.location.href = defaultRedirect;
  }

  deleteSession(["token", "id"]);
}
