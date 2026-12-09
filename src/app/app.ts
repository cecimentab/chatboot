import { Component, signal } from '@angular/core';
import { ChatPage } from './chat-page/chat-page';
@Component({
  selector: 'app-root',
  imports: [ChatPage],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {}
