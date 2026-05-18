import { Component } from '@angular/core';

import { CommonModule } from '@angular/common';

import { FormsModule } from '@angular/forms';

import { ChatService } from '../services/chat-service';

@Component({
  selector: 'app-chat',

  standalone: true,

  imports: [
    CommonModule,
    FormsModule
  ],

  templateUrl: './chat.html',

  styleUrl: './chat.css',
})
export class Chat {

  userMessage = '';

  loading = false;

  messages: any[] = [];

  constructor(
    private chatService: ChatService
  ) {}

  sendMessage() {

    if (!this.userMessage.trim()) {
      return;
    }

    const message = this.userMessage;

    this.messages.push({
      sender: 'user',
      text: message
    });

    this.userMessage = '';

    this.loading = true;

    this.chatService.sendMessage(message)
      .subscribe({

        next: (response: any) => {

          this.messages.push({
            sender: 'el',
            text: response.response
          });

          this.loading = false;
        },

        error: () => {

          this.messages.push({
            sender: 'el',
            text: 'Estou com dificuldade para responder agora.'
          });

          this.loading = false;
        }
      });
  }
}