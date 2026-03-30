import { Injectable } from '@angular/core';
import { Cliente } from '../models/cliente.model';

@Injectable({
  providedIn: 'root'
})
export class ClienteService {
  private clientes: Cliente[] = [
    {
      id: 1,
      nome: 'Ana Silva',
      email: 'ana.silva@email.com',
      telefone: '(44) 99801-1234',
      cpf: '123.456.789-00',
      dataNascimento: '1990-05-15',
      endereco: 'Rua das Flores, 123',
      cidade: 'Maringá',
      estado: 'PR',
      ativo: true
    },
    {
      id: 2,
      nome: 'Carlos Pereira',
      email: 'carlos.p@email.com',
      telefone: '(44) 98765-4321',
      cpf: '987.654.321-00',
      dataNascimento: '1985-11-30',
      endereco: 'Av. Brasil, 456',
      cidade: 'Londrina',
      estado: 'PR',
      ativo: true
    }
  ];

  private nextId = 3;

  getAll(): Cliente[] {
    return this.clientes;
  }

  getById(id: number): Cliente | undefined {
    return this.clientes.find(c => c.id === id);
  }

  create(cliente: Cliente): Cliente {
    cliente.id = this.nextId++;
    this.clientes.push({ ...cliente });
    return cliente;
  }
}
