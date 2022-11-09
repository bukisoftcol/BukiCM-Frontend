import { Injectable } from "@angular/core";
import {
  ActivatedRouteSnapshot,
  CanActivate,
  Router,
  RouterStateSnapshot,
  UrlTree,
} from "@angular/router";
import { Observable } from "rxjs";

@Injectable({
  providedIn: "root",
})
export class AuthGuard implements CanActivate {
  token: string | null | undefined = "";

  constructor(private router: Router) {
    const getToken: string | null | undefined = sessionStorage.getItem("token");
    this.token = getToken;
  }
  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ):
    | Observable<boolean | UrlTree>
    | Promise<boolean | UrlTree>
    | boolean
    | UrlTree {
    if (this.token === "" || this.token === undefined || this.token === null) {
      this.router.navigate(["/login"]); // go to login if not authenticated
      return false;
    }

    return true;
  }
}
