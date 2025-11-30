import { Component } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
@Component({
  selector: 'app-direct-restrict',
  templateUrl: './direct-restrict.component.html',
  styleUrls: ['./direct-restrict.component.scss']
})
export class DirectRestrictComponent {

  constructor(public modal: NgbActiveModal) {}
}
