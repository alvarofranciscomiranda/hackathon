import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface ApiResponse {
  message: string;
  timestamp: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div style="padding: 20px; font-family: Arial, sans-serif;">
      <h1>Rust + Angular Dockerized App</h1>
      
      <div style="margin: 20px 0; padding: 20px; border: 1px solid #ccc; border-radius: 5px;">
        <h2>Health Check</h2>
        <button (click)="checkHealth()" style="padding: 10px 20px; font-size: 16px; cursor: pointer;">
          Check Backend Health
        </button>
        <div *ngIf="healthResponse" style="margin-top: 10px; padding: 10px; background-color: #f0f0f0; border-radius: 3px;">
          <p><strong>Status:</strong> {{ healthResponse.message }}</p>
          <p><strong>Time:</strong> {{ healthResponse.timestamp }}</p>
        </div>
      </div>

      <div style="margin: 20px 0; padding: 20px; border: 1px solid #ccc; border-radius: 5px;">
        <h2>Send Message to Backend</h2>
        <input 
          [(ngModel)]="inputMessage" 
          placeholder="Enter a message"
          style="padding: 8px; width: 300px; font-size: 14px;"
        />
        <button (click)="sendMessage()" style="padding: 8px 20px; margin-left: 10px; font-size: 14px; cursor: pointer;">
          Send
        </button>
        <div *ngIf="apiResponse" style="margin-top: 10px; padding: 10px; background-color: #e8f5e9; border-radius: 3px;">
          <p><strong>Response:</strong> {{ apiResponse.message }}</p>
          <p><strong>Time:</strong> {{ apiResponse.timestamp }}</p>
        </div>
      </div>

      <div *ngIf="errorMessage" style="padding: 10px; background-color: #ffebee; color: #c62828; border-radius: 3px;">
        <strong>Error:</strong> {{ errorMessage }}
      </div>
    </div>
  `
})
export class AppComponent implements OnInit {
  healthResponse: ApiResponse | null = null;
  apiResponse: ApiResponse | null = null;
  inputMessage: string = '';
  errorMessage: string = '';
  private apiUrl = 'http://localhost:8000';

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.checkHealth();
  }

  checkHealth() {
    this.errorMessage = '';
    this.http.get<ApiResponse>(`${this.apiUrl}/health`).subscribe({
      next: (response) => {
        this.healthResponse = response;
      },
      error: (error) => {
        this.errorMessage = `Failed to connect to backend: ${error.message}`;
      }
    });
  }

  sendMessage() {
    if (!this.inputMessage.trim()) {
      this.errorMessage = 'Please enter a message';
      return;
    }
    
    this.errorMessage = '';
    this.http.post<ApiResponse>(`${this.apiUrl}/api/hello`, { text: this.inputMessage }).subscribe({
      next: (response) => {
        this.apiResponse = response;
        this.inputMessage = '';
      },
      error: (error) => {
        this.errorMessage = `Failed to send message: ${error.message}`;
      }
    });
  }
}
