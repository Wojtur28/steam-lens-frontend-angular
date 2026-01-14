import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

interface NavItem {
  path: string;
  label: string;
}

@Component({
  selector: 'app-nav-tabs',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './nav-tabs.html',
  styleUrl: './nav-tabs.css'
})
export class NavTabsComponent {
  readonly navItems: NavItem[] = [
    { path: '/overview', label: 'Overview' },
    { path: '/games', label: 'Games' },
    { path: '/family', label: 'Family' },
    { path: '/settings', label: 'Settings' }
  ];
}
