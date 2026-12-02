import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PostFileServiceService {

  constructor(private http: HttpClient) { }
  private tooBig: boolean = false;
  private handleError(error: HttpErrorResponse){
    if(error.status===0){
      console.error("an error occurred: "+error.error +"error message: "+error.message);
    }else if(error.status===400){
      let er = Object.values(error);
      console.error(`Backend returned code ${error.status}, body was: `+er)
    }else if(error.status===500){
      console.error(error.message);
    }else if (error.status===413){
      console.error('File Too Large!');
    }
    return throwError(()=>new Error('something bad happened: '+error.status)); 

  }
  public postFile(formData: FormData): Observable<any>{
    const url = `http://localhost:8080/api/v1/file/`;
    return this.http.post<any>(url, formData, {
      headers: new HttpHeaders({'Accept': 'application/json'}),
      reportProgress: true, observe: 'response'})
    .pipe(catchError(this.handleError));
  }

  public getAllFiles(): Observable<any>{
    const url = `http://localhost:8080/api/v1/file/`;
    return this.http.get<any>(url)
      .pipe(catchError(this.handleError));
  }
  public getFilebyIdJson(id: string, p0: { responseType: string; observe: string; }): Observable<any>{
    const url = `http://localhost:8080/api/v1/file/${id}`;
    return this.http.get<any>(url)
      .pipe(catchError(this.handleError));
  };
  public getFilebyId(id: string): Observable<Blob>{
    const url = `http://localhost:8080/api/v1/file/${id}/download`;
    return this.http.get(url, {responseType: 'blob'})
      .pipe(catchError(this.handleError));
  };
  public getFilebySongName(songName: string): Observable<any>{
    const url = `http://localhost:8080/api/v1/file/songName`;
    return this.http.get<any>(url, {params: {songName: songName}})
      .pipe(catchError(this.handleError));
  }

  public deleteFileById(id: string): Observable<any>{
    const url = `http://localhost:8080/api/v1/file/${id}`;
    return this.http.delete<any>(url)
      .pipe(catchError(this.handleError));
  }

  public changeFileById(id: string, formData: FormData): Observable<any>{
    const url = `http://localhost:8080/api/v1/file/${id}`;
    return this.http.put<any>(url, formData, {
      headers: new HttpHeaders({'Accept': 'application/json'}),
      reportProgress: true, observe: 'response'})
      .pipe(catchError(this.handleError));
  }
}
