import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { NgbCollapse } from '@ng-bootstrap/ng-bootstrap';
import { SideBar } from './side-bar/side-bar';
import { SourcePanel } from './source-panel/source-panel';
import { Chat } from './chat/chat';

@Component({
  selector: 'app-chat-page',
  imports: [NgbCollapse, SideBar, SourcePanel, Chat],
  templateUrl: './chat-page.html',
  styleUrl: './chat-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChatPage {
  protected readonly title = signal('chat-boot');
  readonly isBurgerMenuCollapsed = signal(true);
}
