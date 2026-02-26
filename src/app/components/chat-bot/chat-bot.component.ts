import { Component, ElementRef, ViewChild } from '@angular/core';
import { ApiService } from 'src/app/services/api.service';
import { marked } from 'marked';

@Component({
  selector: 'app-chat-bot',
  templateUrl: './chat-bot.component.html',
  styleUrls: ['./chat-bot.component.css']
})
export class ChatBotComponent {

  selectedCategory = 'food';
  userInput = '';
  messages: { type: string; text: string }[] = [];
  @ViewChild('scrollMe') private chatContainer!: ElementRef;

  constructor(private apiService: ApiService) { }

  selectCategory(category: string) {
    this.selectedCategory = category;
  }

  sendMessage() {
    if (!this.userInput.trim()) return;

    // Add user message
    this.messages.push({ type: 'user', text: this.userInput });

    // Call API
    this.apiService.sendQuery(this.selectedCategory, this.userInput)
      .subscribe({
        next: (response) => {
          this.messages.push({ type: 'bot', text: response.response });
          this.scrollToBottom();
        },
        error: () => {
          this.messages.push({ type: 'bot', text: 'Sorry, something went wrong!' });
          this.scrollToBottom();
        }
      });

    this.userInput = '';
  }

  scrollToBottom() {
    setTimeout(() => {
      this.chatContainer.nativeElement.scrollTop =
        this.chatContainer.nativeElement.scrollHeight;
    }, 100);
  }

  formatMessage(text: string) {
    return marked.parse(text);
  }


}
