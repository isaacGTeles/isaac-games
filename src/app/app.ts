import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MatButtonModule } from '@angular/material/button'; // Importe do Botão
import { MatIconModule } from '@angular/material/icon';     // Importe do Ícone

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, MatButtonModule, MatIconModule], // Adicione aqui
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  title = 'loja-games';
}