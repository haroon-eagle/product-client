import axios from "axios"; // Importation d'Axios, une bibliothèque pour effectuer des requêtes HTTP
import { Product } from "../models/Product.ts"; // Importation du type Product pour assurer la structure des données

// Définition de l'URL de l'API qui gère les produits
const API_URL = "http://localhost:8000/products"; // Remplace par l'URL réelle si nécessaire

// Fonction pour récupérer tous les produits depuis l'API
export const getProducts = async (): Promise<Product[]> => {
    const response = await axios.get(API_URL); // Envoie une requête GET pour obtenir la liste des produits
    return response.data; // Retourne les données reçues depuis l'API
};

// Fonction pour ajouter un nouveau produit
export const addProduct = async (product: Omit<Product, "id" | "createdAt">): Promise<Product> => {
    // Omit<Product, "id" | "createdAt"> signifie que l'on envoie un produit SANS les champs "id" et "createdAt"
    const response = await axios.post(API_URL, product); // Envoie une requête POST avec les données du produit
    return response.data; // Retourne le produit ajouté avec son ID et la date de création fournis par l'API
};

// Fonction pour mettre à jour un produit existant
export const updateProduct = async (id: number, product: Partial<Product>): Promise<Product> => {
    // Partial<Product> signifie qu'on peut envoyer seulement certains champs du produit (pas forcément tous)
    const response = await axios.put(`${API_URL}/${id}`, product); // Envoie une requête PUT pour modifier le produit avec l'ID donné
    return response.data; // Retourne le produit mis à jour
};

// Fonction pour supprimer un produit
export const deleteProduct = async (id: number): Promise<void> => {
    await axios.delete(`${API_URL}/${id}`); // Envoie une requête DELETE pour supprimer le produit avec l'ID donné
};
