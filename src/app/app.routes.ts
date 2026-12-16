import { Routes } from '@angular/router';
import { Main } from '../components/main/main';
import { Servicios } from '../components/servicios/servicios';
import { AcercaDe } from '../components/acerca-de/acerca-de';
import { NotFound } from '../components/not-found/not-found';

export const routes: Routes = [

    {path: '', component: Main},
    {path: 'home', redirectTo: ''},
    {path: 'servicios', component: Servicios},
    {path: 'acerca-de', component: AcercaDe},
    {path: '**', component: NotFound}

];
