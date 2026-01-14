import { Component, input } from '@angular/core';
import { FamilyMember, getRoleLabel } from '../../../../models/family.model';

@Component({
  selector: 'app-family-members',
  standalone: true,
  templateUrl: './family-members.html',
  styleUrl: './family-members.css'
})
export class FamilyMembersComponent {
  readonly members = input.required<FamilyMember[]>();

  getRoleLabel = getRoleLabel;
}
