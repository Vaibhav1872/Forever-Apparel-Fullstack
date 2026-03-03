package com.foreverapparel.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "products")
@Data 
@NoArgsConstructor
@AllArgsConstructor
public class Product {

    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "product_gen")
    @SequenceGenerator(name = "product_gen", sequenceName = "product_seq", allocationSize = 1)
    @Column(name = "product_id")
    private Long productId;

    @Column(nullable = false)
    private String name;

    private String description;

    // Use columnDefinition to force Oracle NUMBER(10,2) compatibility
    @Column(name = "price", columnDefinition = "NUMBER(10,2)")
    private Double price;

    @Column(name = "stock_quantity")
    private Integer stockQuantity;

    private String category;

    @Column(name = "image_url")
    private String imageUrl;
}