import { Component, computed } from '@angular/core';
import { userState } from '../../state/user.state';

@Component({
  selector: 'app-user-avatar',
  standalone: true,
  templateUrl: './user-avatar.html',
  styleUrl: './user-avatar.css'
})
export class UserAvatarComponent {
  readonly avatarUrl = userState.avatarUrl;
  readonly displayName = userState.displayName;
  readonly isLoading = userState.loading;

  readonly initials = computed(() => {
    const name = this.displayName();
    return name.charAt(0).toUpperCase();
  });
}
