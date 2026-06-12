import { useEffect, useState } from "react";
import { getProducts, addProduct, updateProduct, deleteProduct } from "../../services/productService";
import { Product } from "../../models/Product.ts";

const ProductManager = () => {
    // Déclaration des états
    const [products, setProducts] = useState<Product[]>([]); // Stocke la liste des produits
    const [newProduct, setNewProduct] = useState<Omit<Product, "id" | "createdAt">>({
        nomProduit: "",
        prix: 0,
        quantite: 0,
        description: "",
        disponible: true,
    });
    const [editingId, setEditingId] = useState<number | null>(null); // Stocke l'ID du produit en cours d'édition

    // Charger les produits au démarrage du composant
    useEffect(() => {
        fetchProducts();
    }, []);

    // Récupère la liste des produits depuis l'API
    const fetchProducts = async () => {
        const data = await getProducts();
        setProducts(data);
    };

    // Ajoute un nouveau produit à la liste
    const handleAddProduct = async () => {
        if (!newProduct.nomProduit || newProduct.prix <= 0 || newProduct.quantite < 0) {
            alert("Veuillez remplir tous les champs correctement.");
            return;
        }

        const addedProduct = await addProduct(newProduct);
        setProducts([...products, addedProduct]); // Met à jour la liste avec le nouveau produit
        setNewProduct({ nomProduit: "", prix: 0, quantite: 0, description: "", disponible: true }); // Réinitialise le formulaire
    };

    // Supprime un produit de la liste
    const handleDeleteProduct = async (id: number) => {
        await deleteProduct(id);
        setProducts(products.filter((product) => product.id !== id)); // Met à jour la liste après suppression
    };

    // Prépare l'édition d'un produit
    const startEditing = (id: number) => {
        const product = products.find((p) => p.id === id);
        if (product) {
            setEditingId(id);
            setNewProduct({
                nomProduit: product.nomProduit,
                prix: product.prix,
                quantite: product.quantite,
                description: product.description,
                disponible: product.disponible,
            });
        }
    };

    // Met à jour un produit existant
    const handleUpdateProduct = async () => {
        if (editingId === null) return;

        const updatedProduct = await updateProduct(editingId, newProduct);
        setProducts(products.map((p) => (p.id === editingId ? updatedProduct : p))); // Remplace l'ancien produit par le nouveau

        setEditingId(null);
        setNewProduct({ nomProduit: "", prix: 0, quantite: 0, description: "", disponible: true }); // Réinitialise le formulaire
    };

    return (
        <div className="max-w-4xl mx-auto p-6 bg-gray-100 shadow-lg rounded-lg mt-10">
            {/* Conteneur principal avec styles Tailwind */}
            <h1 className="text-2xl font-bold text-center text-gray-800">Gestion des Produits</h1>

            {/* Formulaire d'ajout/modification */}
            <div className="mt-4">
                <input
                    type="text"
                    placeholder="Nom du produit"
                    value={newProduct.nomProduit}
                    onChange={(e) => setNewProduct({ ...newProduct, nomProduit: e.target.value })}
                    className="border p-2 w-full rounded mb-2" // Style : bordure, padding, largeur max, arrondi, marge en bas
                />
                <input
                    type="number"
                    placeholder="Prix"
                    value={newProduct.prix}
                    onChange={(e) => setNewProduct({ ...newProduct, prix: Number(e.target.value) })}
                    className="border p-2 w-full rounded mb-2"
                />
                <input
                    type="number"
                    placeholder="Quantité"
                    value={newProduct.quantite}
                    onChange={(e) => setNewProduct({ ...newProduct, quantite: Number(e.target.value) })}
                    className="border p-2 w-full rounded mb-2"
                />
                <textarea
                    placeholder="Description"
                    value={newProduct.description}
                    onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                    className="border p-2 w-full rounded mb-2"
                />
                <label className="flex items-center space-x-2">{/* Aligne la checkbox et le texte */}
                    <input
                        type="checkbox"
                        checked={newProduct.disponible}
                        onChange={(e) => setNewProduct({ ...newProduct, disponible: e.target.checked })}
                    />
                    <span>Disponible</span>
                </label>
                <button
                    onClick={editingId ? handleUpdateProduct : handleAddProduct}
                    className="bg-blue-600 text-white px-4 py-2 rounded mt-2 w-full" // Style : fond bleu, texte blanc, padding, arrondi, marge, largeur max
                >
                    {editingId ? "Mettre à jour" : "Ajouter"}
                </button>
            </div>

            {/* Liste des produits */}
            <ul className="mt-6">
                {products.map((product) => (
                    <li key={product.id} className="border p-4 rounded bg-white mb-2 flex justify-between items-center">
                        <div>
                            <p className="font-bold text-lg">{product.nomProduit}</p>
                            <p>Prix : {product.prix} €</p>
                            <p>Quantité : {product.quantite}</p>
                            <p className={product.disponible ? "text-green-600" : "text-red-600"}>
                                {product.disponible ? "Disponible" : "Indisponible"}
                            </p>
                        </div>
                        <div className="space-x-2">{/* Espacement entre les boutons */}
                            <button onClick={() => startEditing(product.id)} className="px-3 py-1 bg-yellow-500 text-white rounded">
                                Modifier
                            </button>
                            <button onClick={() => handleDeleteProduct(product.id)} className="px-3 py-1 bg-red-600 text-white rounded">
                                Supprimer
                            </button>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default ProductManager;
