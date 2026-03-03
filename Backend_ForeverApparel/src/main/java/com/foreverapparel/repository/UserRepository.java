package com.foreverapparel.repository;

import com.foreverapparel.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional; // CRITICAL: Ensure this is imported

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    
    // Returns an Optional wrapper to safely handle missing users
    Optional<User> findByEmail(String email);
    
 
}