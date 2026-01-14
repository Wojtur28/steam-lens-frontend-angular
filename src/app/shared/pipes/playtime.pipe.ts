import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'playtime',
  standalone: true
})
export class PlaytimePipe implements PipeTransform {
  transform(minutes: number | undefined | null): string {
    if (!minutes || minutes === 0) {
      return 'Never played';
    }

    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;

    if (hours === 0) {
      return `${remainingMinutes}m`;
    }

    if (hours < 24) {
      return remainingMinutes > 0 ? `${hours}h ${remainingMinutes}m` : `${hours}h`;
    }

    const days = Math.floor(hours / 24);
    const remainingHours = hours % 24;

    if (days < 7) {
      return remainingHours > 0 ? `${days}d ${remainingHours}h` : `${days}d`;
    }

    return `${hours.toLocaleString()}h`;
  }
}
