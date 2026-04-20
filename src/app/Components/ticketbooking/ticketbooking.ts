import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-ticketbooking',
  imports: [CommonModule,FormsModule],
  templateUrl: './ticketbooking.html',
  styleUrl: './ticketbooking.css',
})
export class Ticketbooking {}
