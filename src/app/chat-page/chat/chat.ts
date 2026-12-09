import { Component, ChangeDetectionStrategy } from '@angular/core';
import { EmptyState } from './empty-state/empty-state';

@Component({
  selector: 'app-chat',
  imports: [EmptyState],
  templateUrl: './chat.html',
  styleUrl: './chat.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Chat {}
