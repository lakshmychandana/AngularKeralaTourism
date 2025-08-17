import { Routes } from '@angular/router';
import { Home } from './home/home';
import { About } from './about/about';
import { District } from './district/district';

export const routes: Routes = [
    {path: '', component:Home},
    {path:'about' ,component:About},
    {path:'distric' ,component:District}

];
