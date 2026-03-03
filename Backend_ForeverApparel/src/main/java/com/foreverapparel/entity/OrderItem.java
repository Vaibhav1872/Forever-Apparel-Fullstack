package com.foreverapparel.entity;

import com.fasterxml.jackson.annotation.JsonBackReference;
import jakarta.persistence.*;
import lombok.Data;
import lombok.ToString;

@Entity
@Table(name = "order_items")
@Data
public class OrderItem {
    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "item_seq")
    @SequenceGenerator(name = "item_seq", sequenceName = "ITEM_SEQ", allocationSize = 1)
    private Long id;

    private String productName;
    private String productImage;
    private Integer quantity;

    @Column(name = "UNIT_PRICE")
    private Double price;

    // ADD THIS: Relationship back to the parent Order
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "order_id")
    @JsonBackReference // Prevents infinite loops when converting to JSON
    @ToString.Exclude  // Prevents infinite loops in Lombok's toString
    private Order order;
}