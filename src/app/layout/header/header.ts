import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NavTabsComponent } from '../nav-tabs/nav-tabs';
import { UserAvatarComponent } from '../user-avatar/user-avatar';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, NavTabsComponent, UserAvatarComponent],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class HeaderComponent {}
