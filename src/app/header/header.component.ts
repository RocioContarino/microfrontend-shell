import { Component, CUSTOM_ELEMENTS_SCHEMA, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatMenuModule } from '@angular/material/menu';
import { MatButtonModule } from '@angular/material/button';
import { User, UserFacadeService, UsersApiService } from '@myorg/user';
import { AthButton } from '@aletheia2/angular';


@Component({
  selector: 'app-header',
  standalone: true,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  imports: [CommonModule, MatMenuModule, MatButtonModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent implements OnInit {

  users: User[] = [];
  activeUser?: User;

  constructor(
    private userFacade: UserFacadeService,
    private usersApi: UsersApiService
  ) {}

  ngOnInit() {
    this.usersApi.getAll().subscribe(users => {
      this.users = users;
      this.activeUser = users[0];        // primero por defecto
      this.userFacade.setUser(users[0]);
    });

    this.userFacade.user$.subscribe(u => {
      this.activeUser = u ?? undefined;
    });
  }

  changeUser(user: User) {
    this.userFacade.setUser(user);
  }

}
