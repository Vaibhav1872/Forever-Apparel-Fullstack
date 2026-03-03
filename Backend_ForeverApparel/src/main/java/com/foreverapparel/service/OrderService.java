package com.foreverapparel.service;

import com.foreverapparel.entity.Order;
import com.foreverapparel.entity.OrderItem; // Import the OrderItem entity
import com.foreverapparel.repository.OrderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime; // Import LocalDateTime
import java.util.List;

@Service
public class OrderService {

    @Autowired
    private OrderRepository orderRepository;

    @Transactional
    public Order placeOrder(Order order) {
        // 1. Set the current timestamp for the Oracle record
        order.setOrderDate(LocalDateTime.now());
        
        // 2. Link each OrderItem to this parent Order to maintain data integrity
        if (order.getItems() != null) {
            for (OrderItem item : order.getItems()) {
                // This ensures the foreign key (ORDER_ID) is set correctly in Oracle
                item.setOrder(order); 
            }
        }
        
        // 3. Save the entire order tree to the database
        return orderRepository.save(order);
    }

    public List<Order> getOrdersByUserId(Long userId) {
        return orderRepository.findByUserId(userId);
    }

    public List<Order> getAllOrders() {
        return orderRepository.findAll();
    }
}