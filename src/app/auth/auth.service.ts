// src/app/auth/auth.service.ts
import { Injectable, signal, Inject, PLATFORM_ID } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { isPlatformBrowser } from '@angular/common';
import { tap } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private user = signal<string | null>(null); // token or user id
  private apiUrl = 'http://localhost:8080/api/auth';
  constructor(private http: HttpClient,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  login(creds: { email: string; password: string }) {
    return this.http.post<{ token: string }>(`${this.apiUrl}/login`, creds)
      .pipe(tap(res => {
                if (isPlatformBrowser(this.platformId)) {
          // Only access localStorage in the browser
          localStorage.setItem('token', res.token);
        }
        //localStorage.setItem('token', res.token);
        this.user.set(res.token);
      }));
  }

  register(payload: any) { return this.http.post(`${this.apiUrl}/register`, payload); }

  logout() {
     //localStorage.removeItem('token'); 
     if (isPlatformBrowser(this.platformId)) {
      // Only access localStorage in the browser
      localStorage.removeItem('token');
    }
     this.user.set(null); }

  getToken() { 
    if (isPlatformBrowser(this.platformId)) {
      // Only access localStorage in the browser
      return localStorage.getItem('token');
    }
    return null;
    //return localStorage.getItem('token'); 
  }

  isLoggedIn() { 
     const token = this.getToken();
    // // optionally check expiry here
     return !!token;
    //return true;
  }

  // expose signal if needed: readonlyUser = computed(() => this.user());
}