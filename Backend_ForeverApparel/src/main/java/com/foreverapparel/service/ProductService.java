package com.foreverapparel.service;

import com.foreverapparel.entity.Product;
import com.foreverapparel.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
public class ProductService {

    @Autowired
    private ProductRepository productRepository;

    public List<Product> getAllProducts() {
        // Fetches all inventory items currently in Oracle
        return productRepository.findAll();
    }

    @Transactional
    public Product addProduct(Product product) {
        // Logic to save the new item to the database
        return productRepository.save(product);
    }

    @Transactional
    public void deleteProduct(Long id) {
        // Removes the item from inventory
        productRepository.deleteById(id);
    }

    public Optional<Product> getProductById(Long id) {
        return productRepository.findById(id);
    }
}