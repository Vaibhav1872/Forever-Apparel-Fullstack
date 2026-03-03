package com.foreverapparel.repository;

import com.foreverapparel.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {
    // Built-in methods like findAll(), save(), and findById() are now available
}