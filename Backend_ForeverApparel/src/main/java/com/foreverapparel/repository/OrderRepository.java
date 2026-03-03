package com.foreverapparel.repository;

import com.foreverapparel.entity.Order;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface OrderRepository extends JpaRepository<Order, Long> {
    
    // Add this line to fix the red error in OrderController
    List<Order> findByUserId(Long userId);
}