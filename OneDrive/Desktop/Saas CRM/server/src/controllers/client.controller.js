const Client = require('../models/client');

async function getClients(req, res) {
  try {
    const tenantId = req.tenantId; // Assuming tenant middleware sets req.tenantId
    const clients = await Client.find({ tenantId });
    res.send(clients);
  } catch (error) {
    console.error('Error getting clients:', error);
    res.status(500).send({ message: 'Internal server error' });
  }
}

async function getClient(req, res) {
  try {
    const { id } = req.params;
    const tenantId = req.tenantId;
    const client = await Client.findOne({ _id: id, tenantId });
    if (!client) return res.status(404).send({ message: 'Client not found' });
    res.send(client);
  } catch (error) {
    console.error('Error getting client:', error);
    res.status(500).send({ message: 'Internal server error' });
  }
}

async function createClient(req, res) {
  try {
    const { name, email, phone, company, metadata } = req.body;
    const tenantId = req.tenantId;
    const client = new Client({ name, email, phone, company, metadata, tenantId });
    await client.save();
    res.status(201).send(client);
  } catch (error) {
    console.error('Error creating client:', error);
    res.status(500).send({ message: 'Internal server error' });
  }
}

async function updateClient(req, res) {
  try {
    const { id } = req.params;
    const { name, email, phone, company, metadata } = req.body;
    const tenantId = req.tenantId;
    const client = await Client.findOneAndUpdate(
      { _id: id, tenantId },
      { name, email, phone, company, metadata },
      { new: true }
    );
    if (!client) return res.status(404).send({ message: 'Client not found' });
    res.send(client);
  } catch (error) {
    console.error('Error updating client:', error);
    res.status(500).send({ message: 'Internal server error' });
  }
}

async function deleteClient(req, res) {
  try {
    const { id } = req.params;
    const tenantId = req.tenantId;
    const client = await Client.findOneAndDelete({ _id: id, tenantId });
    if (!client) return res.status(404).send({ message: 'Client not found' });
    res.send({ message: 'Client deleted' });
  } catch (error) {
    console.error('Error deleting client:', error);
    res.status(500).send({ message: 'Internal server error' });
  }
}

module.exports = { getClients, getClient, createClient, updateClient, deleteClient };
