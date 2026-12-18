import { Routes } from '@angular/router';
import { Home } from './home';
import { Events } from './events';
import { Actualities } from './actualities';
import { Contact } from './contact';
import { Join } from './join';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'events', component: Events },
  { path: 'actualities', component: Actualities },
  { path: 'contact', component: Contact },
  { path: 'join', component: Join },
  { path: '**', redirectTo: '' }
];
