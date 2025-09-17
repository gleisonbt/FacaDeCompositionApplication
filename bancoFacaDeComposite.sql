-- Criação do banco de dados
CREATE DATABASE IF NOT EXISTS FacaDeComposite;
USE FacaDeComposite;

-- Tabela Prestador
CREATE TABLE IF NOT EXISTS Prestador (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(100) NOT NULL,
  cnpj VARCHAR(20) NOT NULL,
  endereco VARCHAR(200) NOT NULL
);

CREATE TABLE IF NOT EXISTS Servico (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(100) NOT NULL,
  prestador_id INT NOT NULL,
  FOREIGN KEY (prestador_id) REFERENCES Prestador(id)
);

-- Inserir um prestador de exemplo
INSERT INTO Prestador (nome, cnpj, endereco) VALUES ('Empresa Exemplo', '12.345.678/0001-99', 'Rua das Flores, 123');

-- Inserir cinco serviços para o prestador criado (id = 1)
INSERT INTO Servico (nome, prestador_id) VALUES ('Serviço 1', 1);
INSERT INTO Servico (nome, prestador_id) VALUES ('Serviço 2', 1);
INSERT INTO Servico (nome, prestador_id) VALUES ('Serviço 3', 1);
INSERT INTO Servico (nome, prestador_id) VALUES ('Serviço 4', 1);
INSERT INTO Servico (nome, prestador_id) VALUES ('Serviço 5', 1);
