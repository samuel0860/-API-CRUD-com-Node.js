const Produto = require('../models/produto');
module.exports = {
  async index(req, res) {
    try {
      const produtos = await Produto.findAll();
      res.status(200).json(produtos);
    } catch (err) {
      res.status(500).json({ message: 'Erro ao buscar produtos' });
    }
  },
  async show(req, res) {
    try {
      const produto = await Produto.findByPk(req.params.id);
      if (!produto) return res.status(404).json({ message: 'Produto não encontrado' });
      res.status(200).json(produto);
    } catch (err) {
      res.status(500).json({ message: 'Erro ao buscar produto' });
    }
  },
  async store(req, res) {
    try {
      const { nome, preco, descricao } = req.body;
      if (!nome || preco == null || !descricao) return res.status(400).json({ message: 'Campos obrigatórios ausentes' });
      const produto = await Produto.create({ nome, preco, descricao });
      res.status(201).json(produto);
    } catch (err) {
      res.status(500).json({ message: 'Erro ao criar produto' });
    }
  },
  async update(req, res) {
    try {
      const produto = await Produto.findByPk(req.params.id);
      if (!produto) return res.status(404).json({ message: 'Produto não encontrado' });
      await produto.update(req.body);
      res.status(200).json(produto);
    } catch (err) {
      res.status(500).json({ message: 'Erro ao atualizar produto' });
    }
  },
  async destroy(req, res) {
    try {
      const produto = await Produto.findByPk(req.params.id);
      if (!produto) return res.status(404).json({ message: 'Produto não encontrado' });
      await produto.destroy();
      res.status(204).send();
    } catch (err) {
      res.status(500).json({ message: 'Erro ao deletar produto' });
    }
  }
};