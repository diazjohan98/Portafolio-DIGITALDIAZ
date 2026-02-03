import { RouterModule, Routes } from '@angular/router';
import { Loading } from './pages/loading/loading';
import { NgModule } from '@angular/core';

export const routes: Routes = [
    { path: '', component: Loading },
    { path: '**', redirectTo: '' }
];

@NgModule({
    imports: [RouterModule.forRoot(routes)],
    exports: [RouterModule]
})

export class AppRoutingModule {}
