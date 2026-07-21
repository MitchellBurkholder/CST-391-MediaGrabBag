export const productQueries = {
    readProducts: 
    'SELECT id AS productId, type as type, title AS title, ageRating as ageRating, genre AS genre, date AS date, publisherOrStudio AS publisherOrStudio FROM mediagrabbag.product',
    readProductsByType: 
    'SELECT id AS productId, type AS type, title AS title, ageRating as ageRating, genre AS genre, date AS date, publisherOrStudio AS publisherOrStudio FROM mediagrabbag.product WHERE mediagrabbag.product.type = ?',
    readProductByTitleSearch: 
    'SELECT id AS productId, type as type, title AS title, ageRating as ageRating, genre AS genre, date AS date, publisherOrStudio AS publisherOrStudio FROM mediagrabbag.product WHERE mediagrabbag.product.title LIKE ?',
    readProductsById: 
    'SELECT id AS productId, type as type, title AS title, ageRating as ageRating, genre AS genre, date AS date, publisherOrStudio AS publisherOrStudio FROM mediagrabbag.product WHERE mediagrabbag.product.id = ?',
    createProduct:
    'INSERT INTO product(type, title, ageRating, genre, date, publisherOrStudio) VALUES(?,?,?,?,?,?)',

    updateProduct:
    'UPDATE mediagrabbag.product SET type = ?, title = ?, ageRating = ?, genre = ?, date = ?, publisherOrStudio = ? WHERE mediagrabbag.product.id = ?',

    deleteProduct:
    'DELETE FROM mediagrabbag.product WHERE id = ?',

}