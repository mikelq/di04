import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class NewsService {

  private apiDataSubject = new BehaviorSubject<any>(null);
  apiData$ = this.apiDataSubject.asObservable();

  constructor(private http: HttpClient) {}

  cargarCategoria(categoria: string) {
    const url = `${environment.apiUrl}/top-headlines?country=us&category=${categoria}&apiKey=${environment.apiKey}`;

    this.http.get(url).subscribe((resp: any) => {
      this.apiDataSubject.next({
        categoria,
        totalResults: resp.totalResults
      });
    });
  }
}
