import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class ChatService {
     private apiUrl =
    'http://localhost:8080/chat';

  constructor(
    private http: HttpClient
  ) {}

  sendMessage(message: string) {

    return this.http.post(
      this.apiUrl,
      {
        message: message
      }
    );
  }
}
