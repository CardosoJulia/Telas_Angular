import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ClienteService } from '../../services/cliente.service';
import { Cliente } from '../../models/cliente.model';

@Component({
  selector: 'app-cliente-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './cliente-list.component.html',
  styleUrls: ['./cliente-list.component.scss']
})
export class ClienteListComponent implements OnInit {
  clientes: Cliente[] = [];
  filteredClientes: Cliente[] = [];
  searchTerm = '';

  constructor(
    private clienteService: ClienteService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.clientes = this.clienteService.getAll();
    this.filteredClientes = [...this.clientes];
  }

  onSearch(): void {
    const term = this.searchTerm.toLowerCase();
    this.filteredClientes = this.clientes.filter(c =>
      c.nome.toLowerCase().includes(term) ||
      c.email.toLowerCase().includes(term) ||
      c.cpf.includes(term) ||
      c.cidade.toLowerCase().includes(term)
    );
  }

  goToCreate(): void {
    this.router.navigate(['/clientes/novo']);
  }

  getInitials(nome: string): string {
    return nome.split(' ').slice(0, 2).map(n => n[0]).join('').toUpperCase();
  }

  getAvatarColor(nome: string): string {
    const colors = ['#2563eb','#7c3aed','#db2777','#d97706','#059669','#dc2626'];
    const idx = nome.charCodeAt(0) % colors.length;
    return colors[idx];
  }
}
